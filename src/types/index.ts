export interface PackageInfo {
  name: string;
  versions: string[];
  latestVersion: string;
  description?: string;
  author?: string;
}

export interface InstalledPackage {
  name: string;
  version: string;
  installPath: string;
  installDate: Date;
}

export interface ZeusConfig {
  repoPath: string;
  installPath: string;
}

export interface CommandOptions {
  verbose?: boolean;
  yes?: boolean;
}
