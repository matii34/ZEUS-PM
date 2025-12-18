import fs from 'fs-extra';
import path from 'path';
import semver from 'semver';
import { PackageInfo } from '../types';

export class PackageManager {
  private static readonly REPO_PATH = path.resolve(__dirname, '../../packages');
  private static readonly INSTALL_PATH = path.resolve(__dirname, '../../installed');
  private static readonly CONFIG_PATH = path.resolve(__dirname, '../../config.json');

  static async initialize(): Promise<void> {
    await fs.ensureDir(this.REPO_PATH);
    await fs.ensureDir(this.INSTALL_PATH);
    
    // Initialize config if it doesn't exist
    if (!(await fs.pathExists(this.CONFIG_PATH))) {
      const config = {
        repoPath: this.REPO_PATH,
        installPath: this.INSTALL_PATH,
        installedPackages: []
      };
      await fs.writeJSON(this.CONFIG_PATH, config, { spaces: 2 });
    }
  }

  static async getAllPackages(): Promise<PackageInfo[]> {
    await this.initialize();
    const packages: PackageInfo[] = [];

    if (!(await fs.pathExists(this.REPO_PATH))) {
      return packages;
    }

    const packageDirs = await fs.readdir(this.REPO_PATH);
    
    for (const packageName of packageDirs) {
      const packagePath = path.join(this.REPO_PATH, packageName);
      const stat = await fs.stat(packagePath);
      
      if (stat.isDirectory()) {
        const versions = await fs.readdir(packagePath);
        const sortedVersions = versions
          .filter(v => this.isValidVersion(v))
          .sort((a, b) => semver.compare(b, a)); // Sort descending (latest first)

        if (sortedVersions.length > 0) {
          const packageInfo: PackageInfo = {
            name: packageName,
            versions: sortedVersions,
            latestVersion: sortedVersions[0]
          };

          // Try to read package metadata from latest version
          const latestPath = path.join(packagePath, sortedVersions[0]);
          const metadataPath = path.join(latestPath, 'package.json');
          
          if (await fs.pathExists(metadataPath)) {
            try {
              const metadata = await fs.readJSON(metadataPath);
              packageInfo.description = metadata.description;
              packageInfo.author = metadata.author;
            } catch (error) {
              // Ignore metadata read errors
            }
          }

          packages.push(packageInfo);
        }
      }
    }

    return packages;
  }

  static async getPackage(packageName: string): Promise<PackageInfo | null> {
    const packages = await this.getAllPackages();
    return packages.find(pkg => pkg.name === packageName) || null;
  }

  static async getLatestVersion(packageName: string): Promise<string | null> {
    const packageInfo = await this.getPackage(packageName);
    return packageInfo ? packageInfo.latestVersion : null;
  }

  static async installPackage(packageName: string, version?: string): Promise<boolean> {
    await this.initialize();
    
    const packageInfo = await this.getPackage(packageName);
    if (!packageInfo) {
      throw new Error(`Package "${packageName}" not found in repository`);
    }

    let targetVersion = version;
    if (!targetVersion) {
      targetVersion = packageInfo.latestVersion;
    }

    // Normalize version format (remove 'v' prefix if present)
    const normalizedVersion = targetVersion.startsWith('v') ? targetVersion.slice(1) : targetVersion;
    
    if (!semver.valid(normalizedVersion)) {
      throw new Error(`Invalid version format: ${targetVersion}`);
    }

    // Create install path
    const installDir = path.join(this.INSTALL_PATH, `${packageName}-${normalizedVersion}`);
    
    try {
      await fs.ensureDir(installDir);
      
      // Find the actual version directory that matches
      const matchingVersion = packageInfo.versions.find(v => {
        const normalized = v.startsWith('v') ? v.slice(1) : v;
        return semver.eq(normalized, normalizedVersion);
      });

      if (!matchingVersion) {
        throw new Error(`Version ${targetVersion} not found for package ${packageName}`);
      }

      // Copy package files
      const sourcePath = path.join(this.REPO_PATH, packageName, matchingVersion);
      if (await fs.pathExists(sourcePath)) {
        await fs.copy(sourcePath, installDir);
      } else {
        throw new Error(`Source package path not found: ${sourcePath}`);
      }

      // Update config
      await this.addInstalledPackage(packageName, normalizedVersion, installDir);
      
      return true;
    } catch (error) {
      console.error(`Failed to install package: ${error}`);
      return false;
    }
  }

  static async uninstallPackage(packageName: string): Promise<boolean> {
    await this.initialize();
    
    const config = await this.getConfig();
    const packageIndex = config.installedPackages.findIndex((pkg: any) => pkg.name === packageName);
    
    if (packageIndex === -1) {
      throw new Error(`Package "${packageName}" is not installed`);
    }

    try {
      const pkg = config.installedPackages[packageIndex];
      
      // Remove package files
      if (await fs.pathExists(pkg.installPath)) {
        await fs.remove(pkg.installPath);
      }

      // Remove from config
      config.installedPackages.splice(packageIndex, 1);
      await fs.writeJSON(this.CONFIG_PATH, config, { spaces: 2 });
      
      return true;
    } catch (error) {
      console.error(`Failed to uninstall package: ${error}`);
      return false;
    }
  }

  static async listInstalledPackages(): Promise<any[]> {
    await this.initialize();
    const config = await this.getConfig();
    return config.installedPackages;
  }

  private static async getConfig(): Promise<any> {
    return await fs.readJSON(this.CONFIG_PATH);
  }

  private static async addInstalledPackage(name: string, version: string, installPath: string): Promise<void> {
    const config = await this.getConfig();
    config.installedPackages.push({
      name,
      version,
      installPath,
      installDate: new Date()
    });
    await fs.writeJSON(this.CONFIG_PATH, config, { spaces: 2 });
  }

  private static isValidVersion(version: string): boolean {
    // Check if directory name looks like a version (starts with v or looks like semver)
    if (version.startsWith('v')) {
      const normalized = version.slice(1);
      return semver.valid(normalized) !== null;
    }
    return semver.valid(version) !== null;
  }
}
