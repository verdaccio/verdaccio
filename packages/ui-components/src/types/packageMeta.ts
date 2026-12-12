import type { Author } from '@verdaccio/types';

export type ModuleType = 'commonjs' | 'module';

export interface Signature {
  keyid: string;
  sig: string;
}

export interface Attestations {
  url: string;
  provenance?: { predicateType: string };
}

export type Latest = {
  author?: string | Author;
  deprecated?: string;
  name: string;
  dist?: {
    fileCount: number;
    unpackedSize: number;
    tarball?: string;
    signatures?: Signature[];
    attestations?: Attestations;
  };
  engines?: {
    node?: string;
    npm?: string;
    pnpm?: string;
    yarn?: string;
  };
  license?: string | LicenseInterface;
  version: string;
  homepage?: string;
  // bugs and repository also accept the plain string form in npm manifests
  bugs?:
    | string
    | {
        url: string;
      };
  repository?:
    | string
    | {
        type?: string;
        url?: string;
      };
  main?: string;
  type?: ModuleType;
  types?: string;
  description?: string;
  // npm accepts a url string, an object, or a list of either
  funding?: string | Funding | (string | Funding)[];
  maintainers?: Developer[];
  contributors?: Developer[];
  keywords?: string | string[];
  dependencies?: PackageDependencies;
  devDependencies?: PackageDependencies;
  peerDependencies?: PackageDependencies;
  optionalDependencies?: PackageDependencies;
  bundleDependencies?: string[];
};

export interface PackageMetaInterface {
  versions?: Versions;
  'dist-tags'?: DistTags;
  time?: Time;
  latest: Latest;
  _uplinks?: Record<string, { fetched: number }>;
}

export interface Developer {
  name: string;
  email?: string;
  url?: string;
  avatar?: string;
  // the sidebar endpoint (packages/web author-utils) sends the gravatar url as `_avatar`
  _avatar?: string;
}

interface Funding {
  type?: string;
  url?: string;
}

export interface LicenseInterface {
  type?: string;
  url?: string;
}

export interface DistTags {
  [key: string]: string;
}

export interface Time {
  [key: string]: string;
}

export interface Versions {
  [key: string]: Version;
}

export interface Version {
  name: string;
  version: string;
  author?: string | Author;
  description?: string;
  license?: string | LicenseInterface;
  main?: string;
  keywords?: string[];
  deprecated?: string;
}

// export interface Author {
//   name?: string;
//   email?: string;
//   url?: string;
//   avatar?: string;
// }

export interface PackageDependencies {
  [key: string]: string;
}
