import chalk from 'chalk';
import inquirer from 'inquirer';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function listCommand(packageName?: string, options?: CommandOptions): Promise<void> {
  try {
    if (packageName) {
      // List versions for a specific package
      const packageInfo = await PackageManager.getPackage(packageName);
      
      if (!packageInfo) {
        console.log(chalk.red(`Package "${packageName}" not found in repository.`));
        return;
      }

      console.log(chalk.blue(`\nPackage: ${packageName}`));
      if (packageInfo.description) {
        console.log(chalk.gray(`Description: ${packageInfo.description}`));
      }
      if (packageInfo.author) {
        console.log(chalk.gray(`Author: ${packageInfo.author}`));
      }
      console.log(chalk.gray(`Latest version: ${packageInfo.latestVersion}`));
      console.log(chalk.yellow('\nAvailable versions:'));

      packageInfo.versions.forEach((version, index) => {
        const isLatest = version === packageInfo.latestVersion;
        const versionText = isLatest ? `${version} (latest)` : version;
        console.log(`  ${chalk.green(versionText)}`);
      });

      console.log('');

    } else {
      // List all packages
      const packages = await PackageManager.getAllPackages();
      
      if (packages.length === 0) {
        console.log(chalk.yellow('No packages found in repository.'));
        console.log(chalk.gray('Add some packages to the packages/ directory to get started.'));
        return;
      }

      console.log(chalk.blue('\nAvailable packages:'));
      console.log('─'.repeat(60));

      packages.forEach(pkg => {
        console.log(`${chalk.cyan(pkg.name)} ${chalk.green(`(${pkg.latestVersion})`)}`);
        if (options?.verbose && pkg.description) {
          console.log(`  ${chalk.gray(pkg.description)}`);
        }
        if (options?.verbose) {
          console.log(`  ${chalk.gray(`Versions: ${pkg.versions.length}`)}`);
        }
        console.log('');
      });

      console.log(chalk.gray(`Total: ${packages.length} package(s)`));
      console.log('');
    }

  } catch (error) {
    console.error(chalk.red(`Error listing packages: ${error instanceof Error ? error.message : error}`));
    process.exit(1);
  }
}
