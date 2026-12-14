import { Command, Option } from 'clipanion';

import { canPublish } from './access';
import { AuthStorageCommand } from './base';
import { loadStorageContext } from './context';

export class StorageSignCommand extends AuthStorageCommand {
  public static paths = [[`storage`, `sign`]];

  static usage = Command.Usage({
    category: `Storage`,
    description: `sign locally published package versions (experimental)`,
    examples: [
      [`Preview signatures without modifying storage`, `verdaccio-admin storage sign --dry-run`],
      [`Sign with the configured active key`, `verdaccio-admin storage sign --yes`],
    ],
  });

  public dryRun = Option.Boolean(`--dry-run`, false, {
    description: `validate tarballs and preview signatures without writing metadata`,
  });

  public async execute(): Promise<number> {
    this.warnExperimental();
    const { config, storage, auth } = await loadStorageContext(this.configPath);
    if (!storage.signingKeyId) {
      this.context.stderr.write(
        `storage sign requires flags.signatures and security.signing.key\n`
      );
      return 1;
    }
    let user;
    try {
      user = await this.resolveOperator(config, auth);
    } catch (err: any) {
      this.context.stderr.write(`${err.message}\n`);
      return 1;
    }

    const packages = await storage.localStorage.getStoragePlugin().get();
    if (
      !this.dryRun &&
      !(await this.confirm(`Sign local versions with ${storage.signingKeyId}? (y/N) `))
    ) {
      this.context.stdout.write(`aborted, no changes made\n`);
      return 1;
    }

    let signed = 0;
    let skipped = 0;
    let failed = 0;
    for (const name of packages) {
      if (!(await canPublish(auth, user, name))) {
        this.context.stderr.write(`skip ${name}: no publish permission\n`);
        failed++;
        continue;
      }
      try {
        const result = await storage.signPackage(name, { dryRun: this.dryRun });
        for (const version of result.signed) {
          this.context.stdout.write(
            `${this.dryRun ? 'would sign' : 'signed'} ${name}@${version}\n`
          );
        }
        for (const error of result.errors) {
          this.context.stderr.write(`failed ${name}@${error.version}: ${error.message}\n`);
        }
        signed += result.signed.length;
        skipped += result.skipped.length;
        failed += result.errors.length;
      } catch (err: any) {
        this.context.stderr.write(`failed ${name}: ${err.message}\n`);
        failed++;
      }
    }
    this.context.stdout.write(
      `${signed} ${this.dryRun ? 'to sign' : 'signed'}, ${skipped} skipped, ${failed} failed\n`
    );
    if (this.dryRun) {
      this.context.stdout.write(`dry-run: no changes made\n`);
    }
    return failed === 0 ? 0 : 1;
  }
}
