import type { Readable } from 'node:stream';

import { hasProxyTo } from '@verdaccio/config';
import { errorUtils, tarballUtils, validationUtils } from '@verdaccio/core';
import type { AttestationsResponse, ProxyInstanceList, RegistryKey } from '@verdaccio/proxy';
import type { Config, Logger, Manifest, Version } from '@verdaccio/types';

import {
  type RegistrySigner,
  checkTarballIntegrity,
  hashTarball,
  loadRegistryPublicKey,
  loadRegistrySigner,
} from './signing';

// registry signing keys rotate every few years; refresh hourly
const REGISTRY_KEYS_TTL = 60 * 60 * 1000;

export interface SignPackageResult {
  signed: string[];
  skipped: string[];
  errors: { version: string; message: string }[];
}

/** What the feature needs from the storage. */
export type RegistrySignaturesSource = {
  uplinks: ProxyInstanceList;
  /** The stored manifest. Rejects when there is none. */
  getManifest(name: string): Promise<Manifest>;
  /** The stored manifest, or null when there is none. */
  findManifest(name: string): Promise<Manifest | null>;
  getLocalTarball(name: string, filename: string, signal: AbortSignal): Promise<Readable>;
  updateManifest(
    name: string,
    update: (manifest: Manifest) => Promise<Manifest | undefined>
  ): Promise<unknown>;
};

/**
 * Registry signatures (`flags.signatures`): the keys and attestations of the uplinks, and the
 * signing of local publications when `security.signing.key` is set.
 */
export class RegistrySignatures {
  private registryKeysCache?: { keys: RegistryKey[] | null; expires: number };
  private signer?: RegistrySigner;
  private signingKeys: RegistryKey[] = [];

  public constructor(
    private readonly config: Config,
    private readonly logger: Logger,
    private readonly source: RegistrySignaturesSource
  ) {}

  /** Loads the signing keys. Without the flag nothing is signed. */
  public async init(config: Config): Promise<void> {
    if (config.flags?.signatures && config.security?.signing?.key !== undefined) {
      const signing = config.security.signing;
      this.signer = await loadRegistrySigner(signing, config.configPath);
      if (signing.previous !== undefined && !Array.isArray(signing.previous)) {
        throw new Error('security.signing.previous must be an array of keys');
      }
      this.signingKeys = [
        this.signer.registryKey,
        ...(await Promise.all(
          (signing.previous ?? []).map((key, index) =>
            loadRegistryPublicKey(key, config.configPath, `security.signing.previous[${index}]`)
          )
        )),
      ];
      this.logger.info({ keyid: this.signingKeyId }, 'registry signing key loaded @{keyid}');
    } else if (!config.flags?.signatures && config.security?.signing !== undefined) {
      this.logger.warn(
        'security.signing is ignored while flags.signatures is disabled: published packages are not signed'
      );
    }
  }

  public get signingKeyId(): string | undefined {
    return this.signer?.registryKey.keyid;
  }

  /**
   * Checks a version about to be published against its tarball and fills its hashes, which are
   * what gets signed. Does nothing when the registry does not sign.
   */
  public async preparePublish(
    name: string,
    version: string,
    metadata: Version,
    tarballName: string,
    tarball: Buffer
  ): Promise<void> {
    if (!this.signer) {
      return;
    }
    this.checkMetadata(name, version, metadata);
    let filename: string;
    try {
      filename = tarballUtils.extractTarballFromUrl(metadata.dist.tarball);
    } catch {
      throw errorUtils.getBadRequest('invalid dist.tarball for registry signing');
    }
    if (filename !== tarballName) {
      throw errorUtils.getBadRequest('dist.tarball does not match the published attachment');
    }
    const hashes = await hashTarball(tarball);
    checkTarballIntegrity(metadata.dist, hashes);
    Object.assign(metadata.dist, hashes);
  }

  /** Signs a version prepared by `preparePublish`. Does nothing when the registry does not sign. */
  public async signVersion(name: string, version: string, metadata: Version): Promise<void> {
    if (this.signer) {
      metadata.dist.signatures = [await this.signer.sign(name, version, metadata.dist.integrity!)];
    }
  }

  /** Signs only locally published versions, keeping the package lock through the metadata write. */
  public async signPackage(name: string, { dryRun = false } = {}): Promise<SignPackageResult> {
    const signer = this.signer;
    if (!signer) {
      throw errorUtils.getBadRequest('flags.signatures and security.signing.key are required');
    }
    const result: SignPackageResult = { signed: [], skipped: [], errors: [] };
    const signVersions = async (manifest: Manifest): Promise<Manifest | undefined> => {
      for (const [version, metadata] of Object.entries(manifest.versions)) {
        try {
          const filename = tarballUtils.extractTarballFromUrl(metadata.dist.tarball);
          if (
            !Object.hasOwn(manifest._attachments ?? {}, filename) ||
            Object.hasOwn(manifest._distfiles ?? {}, filename)
          ) {
            result.skipped.push(version);
            continue;
          }
          this.checkMetadata(name, version, metadata);
          const stream = await this.source.getLocalTarball(
            name,
            filename,
            new AbortController().signal
          );
          const hashes = await hashTarball(stream);
          checkTarballIntegrity(metadata.dist, hashes);
          checkTarballIntegrity({ shasum: manifest._attachments[filename].shasum }, hashes);
          if (
            metadata.dist.signatures?.length === 1 &&
            metadata.dist.integrity === hashes.integrity &&
            signer.verify(name, version, hashes.integrity, metadata.dist.signatures[0])
          ) {
            result.skipped.push(version);
            continue;
          }
          const signature = await signer.sign(name, version, hashes.integrity);
          if (!dryRun) {
            metadata.dist = { ...metadata.dist, ...hashes, signatures: [signature] };
          }
          result.signed.push(version);
        } catch (err: any) {
          result.errors.push({ version, message: err.message });
          this.logger.warn(
            { name, version, err },
            'could not sign @{name}@@{version}: @{err.message}'
          );
        }
      }
      return result.signed.length > 0 ? manifest : undefined;
    };
    if (dryRun) {
      await signVersions(await this.source.getManifest(name));
    } else {
      await this.source.updateManifest(name, signVersions);
    }
    return result;
  }

  private checkMetadata(name: string, version: string, metadata: Version): void {
    if (
      metadata.name !== name ||
      metadata.version !== version ||
      !validationUtils.isObject(metadata.dist)
    ) {
      throw errorUtils.getBadRequest('package identity and dist are required for registry signing');
    }
  }

  /** Registry keys precede uplink keys; the first occurrence of a keyid wins. */
  public async getRegistryKeys(): Promise<RegistryKey[] | null> {
    if (this.registryKeysCache && this.registryKeysCache.expires > Date.now()) {
      return this.registryKeysCache.keys;
    }
    // a complete answer is cached for the TTL, with or without keys; failures are retried
    const byKeyId = new Map<string, RegistryKey>();
    for (const key of this.signingKeys) {
      if (!byKeyId.has(key.keyid)) {
        byKeyId.set(key.keyid, key);
      }
    }
    let complete = true;
    let lastError: Error | undefined;
    for (const uplinkName of Object.keys(this.source.uplinks)) {
      try {
        for (const key of (await this.source.uplinks[uplinkName].getRegistryKeys()) ?? []) {
          const known = byKeyId.get(key.keyid);
          // the first uplink declared wins; a different key under the same id is never served
          if (known && known.key !== key.key) {
            this.logger.warn(
              { uplinkName, keyid: key.keyid },
              'uplink @{uplinkName} publishes a different key for @{keyid}, ignored'
            );
          } else if (!known) {
            byKeyId.set(key.keyid, key);
          }
        }
      } catch (err: any) {
        complete = false;
        lastError = err;
        this.logger.warn(
          { uplinkName, err: err.message },
          'signing keys of uplink @{uplinkName} unavailable: @{err}'
        );
      }
    }
    if (byKeyId.size === 0 && lastError) {
      // no keys because every uplink failed is an outage, not a registry without keys
      throw lastError;
    }
    const keys = byKeyId.size === 0 ? null : [...byKeyId.values()];
    // a partial set is served but not cached, so a recovered uplink is asked again next time
    if (complete) {
      this.registryKeysCache = { keys, expires: Date.now() + REGISTRY_KEYS_TTL };
    }
    return keys;
  }

  /**
   * Attestations of a version, asked to the uplink recorded for it in `_distfiles` or, when
   * unknown, to the uplinks that proxy the package in order. Null when
   * none has them; the last lookup error is thrown when no uplink could answer.
   */
  public async getAttestations(
    name: string,
    version: string
  ): Promise<AttestationsResponse | null> {
    const cached = await this.source.findManifest(name);
    const source = cached ? this.uplinkOfVersion(cached, version) : undefined;
    const candidates = source
      ? [source]
      : Object.keys(this.source.uplinks).filter((uplinkName) =>
          hasProxyTo(name, uplinkName, this.config.packages)
        );
    let lastError: Error | undefined;
    for (const uplinkName of candidates) {
      try {
        const attestations = await this.source.uplinks[uplinkName].getAttestations(name, version);
        if (attestations) {
          return attestations;
        }
        lastError = undefined;
      } catch (err: any) {
        lastError = err;
        this.logger.warn(
          { name, version, uplinkName, err: err.message },
          'attestations of @{name}@@{version} unavailable on uplink @{uplinkName}: @{err}'
        );
      }
    }
    if (lastError) {
      throw lastError;
    }
    return null;
  }

  // `_distfiles` records the uplink a version was merged from (see updateUplinkToRemoteProtocol)
  private uplinkOfVersion(manifest: Manifest, version: string): string | undefined {
    const tarball = manifest.versions?.[version]?.dist?.tarball;
    const registry =
      typeof tarball === 'string'
        ? manifest._distfiles?.[tarballUtils.extractTarballFromUrl(tarball)]?.registry
        : undefined;
    return registry &&
      this.source.uplinks[registry] &&
      hasProxyTo(manifest.name, registry, this.config.packages)
      ? registry
      : undefined;
  }
}
