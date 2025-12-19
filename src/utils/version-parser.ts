import * as semver from 'semver';

export interface VersionInfo {
  name: string;
  version: string;
  fullName: string;
  isLatest: boolean;
  sortOrder: number;
}

export class VersionParser {
  static extractVersionFromFolder(folderName: string, packageName: string): string | null {
    // Match patterns like "git-v2.42.0", "react-v18.2.0", etc.
    const pattern = new RegExp(`${packageName}-v(.+)`, 'i');
    const match = folderName.match(pattern);
    
    if (match && match[1]) {
      return match[1];
    }
    
    return null;
  }

  static parseVersionString(version: string): semver.SemVer | null {
    try {
      return semver.parse(version);
    } catch (error) {
      return null;
    }
  }

  static compareVersions(v1: string, v2: string): number {
    const normalized1 = this.normalizeVersion(v1);
    const normalized2 = this.normalizeVersion(v2);
    return semver.compare(normalized1, normalized2);
  }

  static sortVersions(versions: string[], ascending: boolean = false): string[] {
    const sorted = versions.sort((a, b) => {
      const normalized1 = this.normalizeVersion(a);
      const normalized2 = this.normalizeVersion(b);
      return semver.compare(normalized1, normalized2);
    });
    return ascending ? sorted : sorted.reverse();
  }

  static isValidVersion(version: string): boolean {
    // Check if it's a valid semver
    if (semver.valid(version) !== null) {
      return true;
    }
    
    // Check if it's a simple version like "1", "2", "3" (without dots)
    // These are common for project versions
    if (/^\d+$/.test(version)) {
      return true;
    }
    
    return false;
  }

  static normalizeVersion(version: string): string {
    // If it's already a valid semver, return as-is
    if (semver.valid(version)) {
      return version;
    }
    
    // If it's a simple number like "1", "2", convert to "1.0.0", "2.0.0"
    if (/^\d+$/.test(version)) {
      return `${version}.0.0`;
    }
    
    // If it has one dot like "1.2", convert to "1.2.0"
    if (/^\d+\.\d+$/.test(version)) {
      return `${version}.0`;
    }
    
    return version;
  }

  static isNewerVersion(current: string, candidate: string): boolean {
    const normalizedCurrent = this.normalizeVersion(current);
    const normalizedCandidate = this.normalizeVersion(candidate);
    return semver.gt(normalizedCandidate, normalizedCurrent);
  }

  static isOlderVersion(current: string, candidate: string): boolean {
    const normalizedCurrent = this.normalizeVersion(current);
    const normalizedCandidate = this.normalizeVersion(candidate);
    return semver.lt(normalizedCandidate, normalizedCurrent);
  }

  static formatVersionInfo(folderName: string, packageName: string): VersionInfo | null {
    const version = this.extractVersionFromFolder(folderName, packageName);
    
    if (!version || !this.isValidVersion(version)) {
      return null;
    }

    const semverVersion = this.parseVersionString(version);
    if (!semverVersion) {
      return null;
    }

    return {
      name: packageName,
      version,
      fullName: `${packageName}-v${version}`,
      isLatest: false, // Will be set by caller
      sortOrder: semverVersion.major * 10000 + semverVersion.minor * 100 + semverVersion.patch
    };
  }

  static getLatestVersion(versions: string[]): string | null {
    if (versions.length === 0) {
      return null;
    }

    return versions.reduce((latest, current) => {
      const normalizedLatest = this.normalizeVersion(latest);
      const normalizedCurrent = this.normalizeVersion(current);
      return semver.gt(normalizedCurrent, normalizedLatest) ? current : latest;
    });
  }

  static getNextVersion(current: string, versions: string[]): string | null {
    const sorted = this.sortVersions(versions, true); // ascending
    const currentIndex = sorted.indexOf(current);
    
    if (currentIndex === -1 || currentIndex === sorted.length - 1) {
      return null; // Current version not found or already latest
    }

    return sorted[currentIndex + 1];
  }

  static getPreviousVersion(current: string, versions: string[]): string | null {
    const sorted = this.sortVersions(versions, true); // ascending
    const currentIndex = sorted.indexOf(current);
    
    if (currentIndex <= 0) {
      return null; // Current version not found or already earliest
    }

    return sorted[currentIndex - 1];
  }
}
