import chalk from 'chalk';
import inquirer from 'inquirer';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function uninstallCommand(packageName: string, options?: CommandOptions): Promise<void> {
  try {
    if (!packageName) {
      console.log(chalk.red('Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus uninstall <package-name>'));
      process.exit(1);
    }

    console.log(chalk.blue(`\n🔍 Looking for installed package: ${packageName}`));

    // Check if package is installed
    const installedPackages = await PackageManager.listInstalledPackages();
    const packageToUninstall = installedPackages.find(pkg => pkg.name === packageName);

    if (!packageToUninstall) {
      console.log(chalk.yellow(`⚠️  Package "${packageName}" is not installed.`));
      console.log(chalk.gray('Installed packages:'));
      
      if (installedPackages.length === 0) {
        console.log(chalk.gray('  No packages installed.'));
      } else {
        installedPackages.forEach(pkg => console.log(`  - ${chalk.cyan(pkg.name)} (${pkg.version})`));
      }
      process.exit(1);
    }

    // Show package information
    console.log(chalk.green(`✅ Found installed package: ${packageName}`));
    console.log(chalk.gray(`Version: ${packageToUninstall.version}`));
    console.log(chalk.gray(`Location: ${packageToUninstall.installPath}`));
    console.log(chalk.gray(`Installed: ${packageToUninstall.installDate.toLocaleDateString()}`));

    // Confirmation prompt
    let confirmUninstall = options?.yes;
    
    if (!confirmUninstall) {
      const answers = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Are you sure you want to uninstall ${packageName}?`,
          default: false
        }
      ]);
      confirmUninstall = answers.confirm;
    }

    if (!confirmUninstall) {
      console.log(chalk.yellow('Uninstall cancelled.'));
      return;
    }

    console.log(chalk.blue(`\n🗑️  Uninstalling ${packageName}...`));

    // Perform uninstallation
    try {
      const success = await PackageManager.uninstallPackage(packageName);
      
      if (success) {
        console.log(chalk.green('✅ Package uninstalled successfully!'));
        console.log(chalk.blue('\n📋 Uninstall Summary:'));
        console.log(`Package: ${chalk.cyan(packageName)}`);
        console.log(`Version: ${chalk.green(packageToUninstall.version)}`);
        console.log(`Previous Location: ${chalk.gray(packageToUninstall.installPath)}`);
      } else {
        throw new Error('Uninstallation failed');
      }

    } catch (error) {
      console.log(chalk.red(`❌ Uninstall failed: ${error instanceof Error ? error.message : error}`));
      process.exit(1);
    }

    console.log(chalk.gray('\n💡 Tip: Use "zeus list" to see available packages'));
    console.log(chalk.gray('💡 Tip: Use "zeus install <package-name>" to install packages'));
    console.log('');

  } catch (error) {
    console.error(chalk.red(`Error during uninstallation: ${error instanceof Error ? error.message : error}`));
    process.exit(1);
  }
}
