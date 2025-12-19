import chalk from 'chalk';
import { getItemInfo } from '../../utils/catalog';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function outdatedCommand(): Promise<void> {
  try {
    const installed = await MetadataTracker.getInstalledPackages();

    console.log(chalk.cyan('\n📦 Outdated Packages:\n'));

    if (installed.length === 0) {
      console.log(chalk.yellow('No packages installed.'));
      return;
    }

    const outdated: Array<{ name: string; current: string; latest: string }> = [];

    for (const pkg of installed) {
      const info = await getItemInfo('package', pkg.name);
      if (!info) {
        continue;
      }

      if (pkg.version !== info.latest.version) {
        outdated.push({ name: pkg.name, current: pkg.version, latest: info.latest.version });
      }
    }

    if (outdated.length === 0) {
      console.log(chalk.green('All packages are up to date.'));
      return;
    }

    outdated.forEach((o, index) => {
      const number = chalk.gray(`${index + 1}.`);
      console.log(`${number} ${chalk.cyan(o.name)}  ${chalk.yellow(o.current)} → ${chalk.green(o.latest)}`);
    });

    console.log(chalk.gray(`\nTotal: ${outdated.length} outdated package(s)`));
    console.log(chalk.gray('Use "zeus update <package-name>" to update.\n'));
  } catch (error) {
    console.error(chalk.red(`❌ Error checking outdated packages: ${error}`));
  }
}
