export interface PackageInfo {
  name: string;
  versions: string[];
  latestVersion: string;
  description?: string;
  author?: string;
  keywords?: string[];
  installCount?: number;
  downloadSize?: string;
}

export interface PackageVersion {
  version: string;
  description?: string;
  author?: string;
  changelog?: string;
  installCount?: number;
  downloadSize?: string;
  keywords?: string[];
}

export interface InstalledPackage {
  name: string;
  version: string;
  installPath: string;
  installDate: Date | string;
}

export interface ZeusConfig {
  repoPath: string;
  installPath: string;
  installedPackages: InstalledPackage[];
}

export interface CommandOptions {
  verbose?: boolean;
  yes?: boolean;
}
