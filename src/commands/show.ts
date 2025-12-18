import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';

export async function showCommand(packageName: string, version?: string): Promise<void> {
  try {
    if (!packageName || packageName.trim() === '') {
      console.error(chalk.red('\n❌ Error: Package name is required'));
      console.log(chalk.gray('Usage: zeus show <package-name> [version]'));
      console.log(chalk.gray('Example: zeus show build-tools v2.0.0\n'));
      process.exit(1);
    }

    const pkg = await PackageManager.getPackage(packageName);
    if (!pkg) {
      console.error(chalk.red(`\nPackage "${packageName}" not found in repository`));
      console.log(chalk.gray('Use "zeus search <query>" to find available packages\n'));
      process.exit(1);
    }

    const targetVersion = version || pkg.latestVersion;
    console.log(chalk.blue(`\n📖 Package Details: ${packageName} ${targetVersion}\n`));

    const versionInfo = await PackageManager.getPackageVersion(packageName, targetVersion);

    if (!versionInfo) {
      console.error(chalk.red(`Version "${targetVersion}" not found for package "${packageName}"`));
      console.log(chalk.gray(`\nAvailable versions: ${pkg.versions.join(', ')}\n`));
      process.exit(1);
    }

    console.log(chalk.bold.cyan(`${packageName} @ ${versionInfo.version}`));
    console.log(chalk.gray('─'.repeat(50)));
    console.log('');

    if (versionInfo.description) {
      console.log(chalk.white(versionInfo.description));
      console.log('');
    }

    if (versionInfo.author) {
      console.log(chalk.yellow('Author:') + ` ${versionInfo.author}`);
    }

    if (versionInfo.installCount) {
      console.log(chalk.yellow('Install Count:') + ` ${versionInfo.installCount.toLocaleString()}`);
    }

    if (versionInfo.downloadSize) {
      console.log(chalk.yellow('Download Size:') + ` ${versionInfo.downloadSize}`);
    }

    if (versionInfo.keywords && versionInfo.keywords.length > 0) {
      console.log(chalk.yellow('Keywords:') + ` ${versionInfo.keywords.join(', ')}`);
    }

    if (versionInfo.changelog) {
      console.log('');
      console.log(chalk.yellow('Changelog:'));
      console.log(chalk.white(`  ${versionInfo.changelog}`));
    }

    console.log('');
    console.log(chalk.yellow('Version History:'));
    pkg.versions.forEach((v, index) => {
      const isCurrent = v === versionInfo.version;
      const isLatest = v === pkg.latestVersion;
      let marker = '';
      if (isCurrent && isLatest) {
        marker = chalk.green('(current, latest)');
      } else if (isCurrent) {
        marker = chalk.cyan('(current)');
      } else if (isLatest) {
        marker = chalk.green('(latest)');
      }
      console.log(`  ${chalk.cyan(v)} ${marker}`);
    });

    console.log('');
    console.log(chalk.gray('Use "zeus install ' + packageName + ' ' + versionInfo.version + '" to install\n'));
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
