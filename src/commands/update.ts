import chalk from 'chalk';
import inquirer from 'inquirer';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function updateCommand(packageName: string, version?: string, options?: CommandOptions): Promise<void> {
  try {
    if (!packageName || packageName.trim() === '') {
      console.error(chalk.red('\n❌ Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus update <package-name> [version]'));
      console.log(chalk.gray('Example: zeus update build-tools v2.1.0\n'));
      process.exit(1);
    }

    const installedPkg = await PackageManager.getInstalledPackage(packageName);
    
    if (!installedPkg) {
      console.error(chalk.red(`\nPackage "${packageName}" is not installed`));
      console.log(chalk.gray('Use "zeus installed" to see installed packages'));
      console.log(chalk.gray('Use "zeus install ' + packageName + '" to install it\n'));
      process.exit(1);
    }

    const pkg = await PackageManager.getPackage(packageName);
    if (!pkg) {
      console.error(chalk.red(`\nPackage "${packageName}" not found in repository`));
      process.exit(1);
    }

    const targetVersion = version || pkg.latestVersion;
    const currentVersion = installedPkg.version;

    const currentNormalized = currentVersion.startsWith('v') ? currentVersion.slice(1) : currentVersion;
    const targetNormalized = targetVersion.startsWith('v') ? targetVersion.slice(1) : targetVersion;

    console.log(chalk.blue('\n📦 Update Package\n'));
    console.log(chalk.yellow('Package:') + ` ${packageName}`);
    console.log(chalk.yellow('Current version:') + ` ${currentVersion}`);
    console.log(chalk.yellow('Target version:') + ` ${targetVersion}`);
    console.log('');

    if (currentNormalized === targetNormalized) {
      console.log(chalk.yellow('Package is already at version ' + targetVersion));
      console.log('');
      return;
    }

    if (!options?.yes) {
      const { confirm } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Update ${packageName} from ${currentVersion} to ${targetVersion}?`,
          default: true
        }
      ]);

      if (!confirm) {
        console.log(chalk.yellow('\n⚠️  Update cancelled\n'));
        return;
      }
    }

    console.log(chalk.blue('\n⏳ Updating package...\n'));

    const success = await PackageManager.updatePackage(packageName, targetVersion);

    if (success) {
      console.log(chalk.green(`✅ Successfully updated ${packageName} to ${targetVersion}`));
      console.log(chalk.gray(`   Location: ${installedPkg.installPath}\n`));
    } else {
      console.error(chalk.red('\n❌ Failed to update package\n'));
      process.exit(1);
    }
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
