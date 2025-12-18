import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';

export async function infoCommand(packageName: string): Promise<void> {
  try {
    if (!packageName || packageName.trim() === '') {
      console.error(chalk.red('\n❌ Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus info <package-name>'));
      console.log(chalk.gray('Example: zeus info build-tools\n'));
      process.exit(1);
    }

    console.log(chalk.blue(`\n📦 Fetching information for "${packageName}"...\n`));

    const packageInfo = await PackageManager.getPackageInfo(packageName);

    if (!packageInfo) {
      console.error(chalk.red(`Package "${packageName}" not found in repository`));
      console.log(chalk.gray('\nUse "zeus search <query>" to find available packages\n'));
      process.exit(1);
    }

    console.log(chalk.bold.cyan(`${packageInfo.name}`));
    console.log(chalk.gray('─'.repeat(50)));
    console.log('');

    if (packageInfo.description) {
      console.log(chalk.white(packageInfo.description));
      console.log('');
    }

    console.log(chalk.yellow('Latest Version:') + ` ${chalk.green(packageInfo.latestVersion)}`);
    console.log(chalk.yellow('Total Versions:') + ` ${packageInfo.versions.length}`);
    
    if (packageInfo.author) {
      console.log(chalk.yellow('Author:') + ` ${packageInfo.author}`);
    }

    if (packageInfo.installCount) {
      console.log(chalk.yellow('Install Count:') + ` ${packageInfo.installCount.toLocaleString()}`);
    }

    if (packageInfo.downloadSize) {
      console.log(chalk.yellow('Download Size:') + ` ${packageInfo.downloadSize}`);
    }

    if (packageInfo.keywords && packageInfo.keywords.length > 0) {
      console.log(chalk.yellow('Keywords:') + ` ${packageInfo.keywords.join(', ')}`);
    }

    console.log('');
    console.log(chalk.yellow('Available Versions:'));
    packageInfo.versions.forEach((version, index) => {
      const isLatest = version === packageInfo.latestVersion;
      const marker = isLatest ? chalk.green('(latest)') : '';
      console.log(`  ${chalk.cyan(version)} ${marker}`);
    });

    console.log('');
    console.log(chalk.gray('Use "zeus show ' + packageName + ' [version]" for version details'));
    console.log(chalk.gray('Use "zeus install ' + packageName + '" to install\n'));
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
