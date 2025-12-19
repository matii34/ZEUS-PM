import * as semver from 'semver';

export interface VersionInfo {
  name: string;
  version: string;
  fullName: string;
  isLatest: boolean;
  sortOrder: number;
}

export class VersionParser {
  static extractVersionFromFolder(folderName: string, itemName: string): string | null {
    // Supported patterns:
    // - "git-v2.42.0"
    // - "git-2.42.0"
    // - "matin-v1"
    const vPattern = new RegExp(`^${escapeRegExp(itemName)}-v(.+)$`, 'i');
    const vMatch = folderName.match(vPattern);
    if (vMatch?.[1]) {
      return vMatch[1];
    }

    const dashPattern = new RegExp(`^${escapeRegExp(itemName)}-(.+)$`, 'i');
    const dashMatch = folderName.match(dashPattern);
    if (dashMatch?.[1]) {
      return dashMatch[1];
    }

    return null;
  }

  static normalize(version: string): string | null {
    const cleaned = version.startsWith('v') ? version.slice(1) : version;

    const valid = semver.valid(cleaned);
    if (valid) {
      return valid;
    }

    const coerced = semver.coerce(cleaned);
    return coerced?.version ?? null;
  }

  static parseVersionString(version: string): semver.SemVer | null {
    const normalized = this.normalize(version);
    if (!normalized) {
      return null;
    }

    return semver.parse(normalized);
  }

  static compareVersions(v1: string, v2: string): number {
    const n1 = this.normalize(v1);
    const n2 = this.normalize(v2);

    if (n1 && n2) {
      return semver.compare(n1, n2);
    }

    return v1.localeCompare(v2);
  }

  static sortVersions(versions: string[], ascending: boolean = false): string[] {
    const sorted = [...versions].sort((a, b) => this.compareVersions(a, b));
    return ascending ? sorted : sorted.reverse();
  }

  static isValidVersion(version: string): boolean {
    return this.normalize(version) !== null;
  }

  static isNewerVersion(current: string, candidate: string): boolean {
    return this.compareVersions(current, candidate) < 0;
  }

  static isOlderVersion(current: string, candidate: string): boolean {
    return this.compareVersions(current, candidate) > 0;
  }

  static formatVersionInfo(folderName: string, itemName: string): VersionInfo | null {
    const version = this.extractVersionFromFolder(folderName, itemName);

    if (!version || !this.isValidVersion(version)) {
      return null;
    }

    const semverVersion = this.parseVersionString(version);
    if (!semverVersion) {
      return null;
    }

    return {
      name: itemName,
      version,
      fullName: `${itemName}-v${version}`,
      isLatest: false, // Will be set by caller
      sortOrder: semverVersion.major * 10000 + semverVersion.minor * 100 + semverVersion.patch
    };
  }

  static getLatestVersion(versions: string[]): string | null {
    const sorted = this.sortVersions(versions);
    return sorted[0] ?? null;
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

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
