import { execSync } from 'child_process';
import chalk from 'chalk';

export class GitManager {
  static async pullLatest(): Promise<{ success: boolean; message: string }> {
    try {
      console.log(chalk.blue('🔄 Fetching latest changes from GitHub...'));
      
      // Fetch latest changes
      execSync('git fetch origin main', { 
        cwd: process.cwd(),
        stdio: 'pipe'
      });
      
      // Check if there are changes to pull
      const status = execSync('git status -uno', { 
        cwd: process.cwd(),
        encoding: 'utf-8'
      });
      
      if (status.includes('Your branch is behind')) {
        // Pull changes
        execSync('git pull origin main', { 
          cwd: process.cwd(),
          stdio: 'pipe'
        });
        
        return {
          success: true,
          message: 'Successfully pulled latest changes from GitHub'
        };
      }
      
      return {
        success: true,
        message: 'Already up to date with GitHub'
      };
    } catch (error: any) {
      return {
        success: false,
        message: `Failed to pull from GitHub: ${error.message}`
      };
    }
  }

  static async addFiles(filePath: string): Promise<{ success: boolean; message: string }> {
    try {
      execSync(`git add "${filePath}"`, { 
        cwd: process.cwd(),
        stdio: 'pipe'
      });
      
      return {
        success: true,
        message: `Added ${filePath} to git staging`
      };
    } catch (error: any) {
      return {
        success: false,
        message: `Failed to add files: ${error.message}`
      };
    }
  }

  static async commit(message: string): Promise<{ success: boolean; message: string }> {
    try {
      execSync(`git commit -m "${message}"`, { 
        cwd: process.cwd(),
        stdio: 'pipe'
      });
      
      return {
        success: true,
        message: 'Committed changes successfully'
      };
    } catch (error: any) {
      // Check if it's because there's nothing to commit
      if (error.message.includes('nothing to commit')) {
        return {
          success: false,
          message: 'No changes to commit'
        };
      }
      
      return {
        success: false,
        message: `Failed to commit: ${error.message}`
      };
    }
  }

  static async push(): Promise<{ success: boolean; message: string }> {
    try {
      console.log(chalk.blue('📤 Pushing to GitHub main branch...'));
      
      execSync('git push origin main', { 
        cwd: process.cwd(),
        stdio: 'pipe'
      });
      
      return {
        success: true,
        message: 'Successfully pushed to GitHub main branch'
      };
    } catch (error: any) {
      return {
        success: false,
        message: `Failed to push to GitHub: ${error.message}`
      };
    }
  }

  static async checkForConflicts(): Promise<{ hasConflicts: boolean; message: string }> {
    try {
      const status = execSync('git status', { 
        cwd: process.cwd(),
        encoding: 'utf-8'
      });
      
      if (status.includes('Unmerged paths') || status.includes('both modified')) {
        return {
          hasConflicts: true,
          message: 'Git conflicts detected. Please resolve them manually.'
        };
      }
      
      return {
        hasConflicts: false,
        message: 'No conflicts detected'
      };
    } catch (error: any) {
      return {
        hasConflicts: false,
        message: `Could not check for conflicts: ${error.message}`
      };
    }
  }

  static getGitHubRepoUrl(): string {
    try {
      const remoteUrl = execSync('git remote get-url origin', { 
        cwd: process.cwd(),
        encoding: 'utf-8'
      }).trim();
      
      // Convert git URL to HTTPS GitHub URL
      // Format: https://username:token@github.com/user/repo.git
      // or: https://github.com/user/repo.git
      const match = remoteUrl.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
      if (match) {
        return `https://github.com/${match[1]}/${match[2]}`;
      }
      
      return remoteUrl;
    } catch (error) {
      return 'https://github.com/matii34/ZEUS-PM';
    }
  }

  static getCurrentBranch(): string {
    try {
      return execSync('git branch --show-current', { 
        cwd: process.cwd(),
        encoding: 'utf-8'
      }).trim();
    } catch (error) {
      return 'unknown';
    }
  }

  static async ensureCleanWorkingDirectory(): Promise<{ isClean: boolean; message: string }> {
    try {
      const status = execSync('git status --porcelain', { 
        cwd: process.cwd(),
        encoding: 'utf-8'
      }).trim();
      
      // Allow only new files we're about to add
      const lines = status.split('\n').filter(line => line.trim());
      const hasUncommittedChanges = lines.some(line => {
        // ?? means untracked, which is OK for new project files
        return !line.startsWith('??');
      });
      
      if (hasUncommittedChanges) {
        return {
          isClean: false,
          message: 'You have uncommitted changes. Please commit or stash them first.'
        };
      }
      
      return {
        isClean: true,
        message: 'Working directory is clean'
      };
    } catch (error: any) {
      return {
        isClean: false,
        message: `Could not check working directory: ${error.message}`
      };
    }
  }
}
