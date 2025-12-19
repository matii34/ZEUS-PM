import * as path from 'path';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { FileManager } from '../../utils/file-manager';
import { VersionParser } from '../../utils/version-parser';
import { GitManager } from '../../utils/git-manager';

interface ProjectNewOptions {
  name?: string;
  version?: string;
  source?: string;
}

export async function projectNewCommand(options: ProjectNewOptions = {}): Promise<void> {
  try {
    console.log(chalk.cyan('\n📁 Create New Project\n'));
    
    // Check if we're on main branch
    const currentBranch = GitManager.getCurrentBranch();
    if (currentBranch !== 'main') {
      console.log(chalk.yellow(`⚠️  You are on branch '${currentBranch}'. Switching to main branch...`));
      try {
        const { execSync } = require('child_process');
        execSync('git checkout main', { cwd: process.cwd(), stdio: 'pipe' });
        console.log(chalk.green('✅ Switched to main branch\n'));
      } catch (error) {
        console.log(chalk.red('❌ Failed to switch to main branch. Please switch manually.'));
        return;
      }
    }

    // Ensure working directory is clean
    const cleanCheck = await GitManager.ensureCleanWorkingDirectory();
    if (!cleanCheck.isClean) {
      console.log(chalk.red(`❌ ${cleanCheck.message}`));
      return;
    }

    // Pull latest changes from GitHub
    const pullResult = await GitManager.pullLatest();
    if (!pullResult.success) {
      console.log(chalk.red(`❌ ${pullResult.message}`));
      console.log(chalk.yellow('Please resolve any issues and try again.'));
      return;
    }
    console.log(chalk.green(`✅ ${pullResult.message}\n`));

    // Check for conflicts
    const conflictCheck = await GitManager.checkForConflicts();
    if (conflictCheck.hasConflicts) {
      console.log(chalk.red(`❌ ${conflictCheck.message}`));
      return;
    }

    // Gather project information
    let projectName = options.name;
    let projectVersion = options.version;
    let sourceDir = options.source;

    if (!projectName) {
      const { name } = await inquirer.prompt([
        {
          type: 'input',
          name: 'name',
          message: 'Project name:',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Project name is required';
            }
            if (!/^[a-z0-9-]+$/.test(input)) {
              return 'Project name must contain only lowercase letters, numbers, and hyphens';
            }
            return true;
          }
        }
      ]);
      projectName = name;
    }

    if (!projectVersion) {
      const { version } = await inquirer.prompt([
        {
          type: 'input',
          name: 'version',
          message: 'Version (e.g., v1, v1.0.0, v2.1.0):',
          default: 'v1',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Version is required';
            }
            // Allow formats like v1, v1.0.0, 1.0.0, etc.
            if (!/^v?\d+(\.\d+)?(\.\d+)?$/.test(input)) {
              return 'Version must be in format like v1, v1.0.0, or 1.0.0';
            }
            return true;
          }
        }
      ]);
      projectVersion = version;
    }

    // Normalize version (ensure it starts with 'v')
    if (!projectVersion!.startsWith('v')) {
      projectVersion = 'v' + projectVersion;
    }

    if (!sourceDir) {
      const { source } = await inquirer.prompt([
        {
          type: 'input',
          name: 'source',
          message: 'Source directory (path to your project files):',
          validate: async (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Source directory is required';
            }
            const exists = await FileManager.exists(input);
            if (!exists) {
              return `Directory '${input}' does not exist`;
            }
            return true;
          }
        }
      ]);
      sourceDir = source;
    }

    // Check if project version already exists
    const projectDir = path.join(process.cwd(), 'projects', projectName!);
    const versionDir = path.join(projectDir, `${projectName}-${projectVersion}`);
    
    const versionExists = await FileManager.exists(versionDir);
    const isNewProject = !await FileManager.exists(projectDir);

    if (versionExists) {
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: `Version ${projectVersion} already exists for project ${projectName}. Overwrite?`,
          default: false
        }
      ]);

      if (!overwrite) {
        console.log(chalk.yellow('❌ Operation cancelled.'));
        return;
      }
    }

    // Show summary
    console.log(chalk.cyan('\n📋 Summary:'));
    console.log(chalk.gray(`  Project: ${projectName}`));
    console.log(chalk.gray(`  Version: ${projectVersion}`));
    console.log(chalk.gray(`  Source: ${sourceDir}`));
    console.log(chalk.gray(`  Destination: ${versionDir}`));
    console.log(chalk.gray(`  Type: ${isNewProject ? 'New project' : 'New version for existing project'}\n`));

    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Proceed with upload?',
        default: true
      }
    ]);

    if (!confirm) {
      console.log(chalk.yellow('❌ Operation cancelled.'));
      return;
    }

    // Create project directory if it doesn't exist
    await FileManager.ensureDir(projectDir);

    // Copy files to destination
    console.log(chalk.blue('\n📁 Copying project files...'));
    await FileManager.copyDir(sourceDir!, versionDir);
    console.log(chalk.green('✅ Files copied successfully\n'));

    // Git operations
    console.log(chalk.blue('📦 Staging files for commit...'));
    const addResult = await GitManager.addFiles(`projects/${projectName}/${projectName}-${projectVersion}/`);
    if (!addResult.success) {
      console.log(chalk.red(`❌ ${addResult.message}`));
      return;
    }
    console.log(chalk.green('✅ Files staged\n'));

    // Commit with appropriate message
    const commitMessage = isNewProject
      ? `Add project: ${projectName} ${projectVersion}`
      : `Add version: ${projectName} ${projectVersion} to existing project`;

    console.log(chalk.blue(`💾 Committing: "${commitMessage}"...`));
    const commitResult = await GitManager.commit(commitMessage);
    if (!commitResult.success) {
      console.log(chalk.red(`❌ ${commitResult.message}`));
      return;
    }
    console.log(chalk.green('✅ Changes committed\n'));

    // Push to GitHub
    const pushResult = await GitManager.push();
    if (!pushResult.success) {
      console.log(chalk.red(`❌ ${pushResult.message}`));
      console.log(chalk.yellow('\n💡 Troubleshooting:'));
      console.log(chalk.yellow('  1. Check your internet connection'));
      console.log(chalk.yellow('  2. Verify your GitHub credentials'));
      console.log(chalk.yellow('  3. Ensure you have push access to the repository'));
      console.log(chalk.yellow('  4. Try: git push origin main'));
      return;
    }
    console.log(chalk.green(`✅ ${pushResult.message}\n`));

    // Show success message with GitHub link
    const repoUrl = GitManager.getGitHubRepoUrl();
    const projectUrl = `${repoUrl}/tree/main/projects/${projectName}/${projectName}-${projectVersion}`;

    console.log(chalk.green('🎉 Project uploaded successfully!\n'));
    console.log(chalk.cyan('📍 GitHub URLs:'));
    console.log(chalk.blue(`  Repository: ${repoUrl}`));
    console.log(chalk.blue(`  Project: ${projectUrl}\n`));
    console.log(chalk.yellow('✨ Your project is now available on GitHub!'));
    console.log(chalk.gray(`   Users can install it with: zeus project install ${projectName}\n`));

  } catch (error: any) {
    console.error(chalk.red(`❌ Error creating project: ${error.message}`));
    console.log(chalk.yellow('\n💡 Please check the error above and try again.'));
  }
}
