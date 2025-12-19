import { execSync } from 'child_process';
import * as path from 'path';
import { FileManager } from './file-manager';

export class GitHubFetcher {
  private static readonly GITHUB_REPO = 'https://github.com/matii34/ZEUS-PM';
  private static readonly CACHE_DIR = path.join(process.cwd(), '.zeus-cache');

  /**
   * Fetch the latest projects from GitHub main branch
   */
  static async fetchLatestProjects(): Promise<boolean> {
    try {
      // Use git to fetch the latest changes
      execSync('git fetch origin main', {
        cwd: process.cwd(),
        stdio: 'pipe'
      });

      // Merge changes to get latest projects
      execSync('git merge origin/main --no-edit', {
        cwd: process.cwd(),
        stdio: 'pipe'
      });

      return true;
    } catch (error) {
      // If fetch/merge fails, we'll use local files
      return false;
    }
  }

  /**
   * Ensure we have the latest project list from GitHub
   */
  static async ensureLatestProjects(): Promise<void> {
    try {
      // Quick check - just fetch metadata without merging
      execSync('git fetch origin main', {
        cwd: process.cwd(),
        stdio: 'pipe',
        timeout: 5000 // 5 second timeout
      });
    } catch (error) {
      // If fetching fails (offline, etc.), continue with local files
    }
  }

  /**
   * Get the projects directory path
   */
  static getProjectsDir(): string {
    return path.join(process.cwd(), 'projects');
  }

  /**
   * Check if running from a git repository
   */
  static isGitRepository(): boolean {
    try {
      execSync('git rev-parse --git-dir', {
        cwd: process.cwd(),
        stdio: 'pipe'
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get the GitHub URL for a specific project
   */
  static getProjectUrl(projectName: string, version: string): string {
    return `${this.GITHUB_REPO}/tree/main/projects/${projectName}/${projectName}-${version}`;
  }

  /**
   * Get the GitHub raw content URL
   */
  static getRawContentUrl(filePath: string): string {
    return `https://raw.githubusercontent.com/matii34/ZEUS-PM/main/${filePath}`;
  }
}
