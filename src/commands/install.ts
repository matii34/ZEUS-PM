import chalk from 'chalk';
import inquirer from 'inquirer';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function installCommand(packageName?: string, version?: string, options?: CommandOptions): Promise<void> {
  try {
    if (!packageName) {
      console.log(chalk.red('Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus install <package-name> [version]'));
      process.exit(1);
    }

    console.log(chalk.blue(`\n🔍 Looking for package: ${packageName}`));
    
    // Check if package exists
    const packageInfo = await PackageManager.getPackage(packageName);
    if (!packageInfo) {
      console.log(chalk.red(`❌ Package "${packageName}" not found in repository.`));
      console.log(chalk.gray('Available packages:'));
      const packages = await PackageManager.getAllPackages();
      if (packages.length > 0) {
        packages.forEach(pkg => console.log(`  - ${chalk.cyan(pkg.name)}`));
      }
      process.exit(1);
    }

    // Determine version to install
    let targetVersion = version;
    if (!targetVersion) {
      targetVersion = packageInfo.latestVersion;
      console.log(chalk.gray(`No version specified. Installing latest: ${targetVersion}`));
    }

    console.log(chalk.green(`✅ Package found: ${packageName}`));
    console.log(chalk.gray(`Version to install: ${targetVersion}`));

    // Interactive installation location selection
    let installPath: string;
    
    if (options?.yes) {
      installPath = './installed';
    } else {
      const answers = await inquirer.prompt([
        {
          type: 'list',
          name: 'installLocation',
          message: 'Where would you like to install this package?',
          choices: [
            { name: 'Current directory (./installed)', value: './installed' },
            { name: 'Home directory (~/.zeus-packages)', value: '~/.zeus-packages' },
            { name: 'Custom path', value: 'custom' }
          ]
        },
        {
          type: 'input',
          name: 'customPath',
          message: 'Enter custom installation path:',
          when: (answers) => answers.installLocation === 'custom',
          validate: (input: string) => {
            if (!input.trim()) {
              return 'Path cannot be empty';
            }
            return true;
          }
        }
      ]);

      installPath = answers.installLocation === 'custom' ? answers.customPath : answers.installLocation;
    }

    console.log(chalk.blue(`\n📦 Installing ${packageName}@${targetVersion}...`));

    // Perform installation
    try {
      console.log(chalk.yellow('⏳ Copying files...'));
      
      const success = await PackageManager.installPackage(packageName, targetVersion);
      
      if (success) {
        console.log(chalk.green('✅ Installation completed successfully!'));
        
        // Show post-installation information
        console.log(chalk.blue('\n📋 Installation Summary:'));
        console.log(`Package: ${chalk.cyan(packageName)}`);
        console.log(`Version: ${chalk.green(targetVersion)}`);
        console.log(`Location: ${chalk.gray(installPath)}/${packageName}-${targetVersion.replace('v', '')}`);
      } else {
        throw new Error('Installation failed');
      }
      
      // Check if there are any post-install instructions
      try {
        const packagePath = `./packages/${packageName}/${targetVersion}`;
        // In a real implementation, you'd read README or instructions files here
      } catch (error) {
        // Ignore if no instructions found
      }

    } catch (error) {
      console.log(chalk.red(`❌ Installation failed: ${error instanceof Error ? error.message : error}`));
      process.exit(1);
    }

    console.log(chalk.gray('\n💡 Tip: Use "zeus list" to see available packages'));
    console.log(chalk.gray('💡 Tip: Use "zeus uninstall <package-name>" to remove packages'));
    console.log('');

  } catch (error) {
    console.error(chalk.red(`Error during installation: ${error instanceof Error ? error.message : error}`));
    process.exit(1);
  }
}
