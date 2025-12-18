import chalk from 'chalk';
import inquirer from 'inquirer';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function rollbackCommand(packageName: string, version: string, options?: CommandOptions): Promise<void> {
  try {
    if (!packageName || packageName.trim() === '') {
      console.error(chalk.red('\n❌ Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus rollback <package-name> <version>'));
      console.log(chalk.gray('Example: zeus rollback build-tools v2.0.0\n'));
      process.exit(1);
    }

    if (!version || version.trim() === '') {
      console.error(chalk.red('\n❌ Error: Version is required'));
      console.log(chalk.gray('Usage: zeus rollback <package-name> <version>'));
      console.log(chalk.gray('Example: zeus rollback build-tools v2.0.0\n'));
      process.exit(1);
    }

    const installedPkg = await PackageManager.getInstalledPackage(packageName);
    
    if (!installedPkg) {
      console.error(chalk.red(`\nPackage "${packageName}" is not installed`));
      console.log(chalk.gray('Use "zeus installed" to see installed packages'));
      console.log(chalk.gray('Use "zeus install ' + packageName + '" to install it\n'));
      process.exit(1);
    }

    const currentVersion = installedPkg.version;

    console.log(chalk.blue('\n🔄 Rollback Package\n'));
    console.log(chalk.yellow('Package:') + ` ${packageName}`);
    console.log(chalk.yellow('Current version:') + ` ${currentVersion}`);
    console.log(chalk.yellow('Rollback to:') + ` ${version}`);
    console.log('');
    console.log(chalk.red('⚠️  Warning: Rolling back to an older version may cause compatibility issues.'));
    console.log('');

    if (!options?.yes) {
      const { confirm } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Rollback ${packageName} from ${currentVersion} to ${version}?`,
          default: false
        }
      ]);

      if (!confirm) {
        console.log(chalk.yellow('\n⚠️  Rollback cancelled\n'));
        return;
      }
    }

    console.log(chalk.blue('\n⏳ Rolling back package...\n'));

    const success = await PackageManager.rollbackPackage(packageName, version);

    if (success) {
      console.log(chalk.green(`✅ Successfully rolled back ${packageName} to ${version}`));
      console.log(chalk.gray(`   Location: ${installedPkg.installPath}\n`));
    } else {
      console.error(chalk.red('\n❌ Failed to rollback package\n'));
      process.exit(1);
    }
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
