import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';

const PASSWORD = process.env.ZEUS_PASSWORD || 'matin123';

export async function projectNewCommand() {
  try {
    // 1. Password prompt
    const { password } = await inquirer.prompt([
      {
        type: 'password',
        name: 'password',
        message: 'Enter password to add a new project:',
      },
    ]);

    // 2. Password validation
    if (password !== PASSWORD) {
      console.error(chalk.red('❌ Incorrect password. Contact the dev for the password.'));
      process.exit(1);
    }

    // 3. Project path prompt
    const { projectPath } = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectPath',
        message: 'Enter path to your project folder:',
        validate: (input) => {
          if (!input) return 'Path is required';
          if (!fs.existsSync(input)) return 'Path does not exist';
          if (!fs.statSync(input).isDirectory()) return 'Path is not a directory';
          return true;
        },
      },
    ]);

    const absoluteProjectPath = path.resolve(projectPath);

    // 4. Validate project folder
    const packageJsonPath = path.join(absoluteProjectPath, 'package.json');
    const readmePath = path.join(absoluteProjectPath, 'README.md');

    if (!fs.existsSync(packageJsonPath)) {
      console.error(chalk.red('❌ Missing package.json in the project folder.'));
      process.exit(1);
    }

    if (!fs.existsSync(readmePath)) {
      console.error(chalk.red('❌ Missing README.md in the project folder.'));
      process.exit(1);
    }

    const packageJson = fs.readJsonSync(packageJsonPath);
    const { name, version, description } = packageJson;

    if (!name || !version || !description) {
      console.error(chalk.red('❌ package.json must have name, version, and description fields.'));
      process.exit(1);
    }

    // 5. Create project structure
    const projectsDir = path.join(process.cwd(), 'projects');
    const targetProjectDir = path.join(projectsDir, name);
    const targetVersionDir = path.join(targetProjectDir, `${name}-v${version}`);

    if (fs.existsSync(targetVersionDir)) {
      console.error(chalk.red(`❌ Project version ${version} already exists at ${targetVersionDir}`));
      process.exit(1);
    }

    console.log(chalk.blue(`\nCreating project structure at ${targetVersionDir}...`));

    // Create directories
    fs.ensureDirSync(targetVersionDir);

    // Copy files
    fs.copySync(absoluteProjectPath, targetVersionDir, {
      filter: (src) => {
        const basename = path.basename(src);
        return basename !== '.git' && basename !== 'node_modules';
      }
    });

    // 6. Upload to GitHub
    console.log(chalk.blue('Uploading to GitHub...'));

    try {
      // Add files
      execSync('git add .', { stdio: 'inherit', cwd: process.cwd() });
      
      // Commit
      execSync(`git commit -m "Add project ${name} v${version}"`, { stdio: 'inherit', cwd: process.cwd() });
      
      // Push
      execSync('git push origin main', { stdio: 'inherit', cwd: process.cwd() });
      
      console.log(chalk.green('\n✓ Project uploaded successfully!'));
      console.log(`Project: ${name} v${version}`);
      console.log('Available for all zeus users via:');
      console.log(chalk.cyan(`  zeus project install ${name}`));

    } catch (gitError: any) {
      console.error(chalk.red('\n❌ Git operation failed.'));
      console.error(chalk.yellow('Details: ' + gitError.message));
      console.error(chalk.yellow('The project files were copied locally but not pushed.'));
      process.exit(1);
    }

  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}`));
    process.exit(1);
  }
}
