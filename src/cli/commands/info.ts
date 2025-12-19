import chalk from 'chalk';
import { getItemInfo } from '../../utils/catalog';

export async function infoCommand(packageName: string): Promise<void> {
  try {
    const info = await getItemInfo('package', packageName);

    if (!info) {
      console.log(chalk.red(`❌ Package '${packageName}' not found.`));
      return;
    }

    console.log(chalk.cyan(`\nℹ️  Package Info: ${chalk.bold(info.name)}\n`));
    console.log(`${chalk.gray('Description:')} ${info.description}`);

    if (info.category) {
      console.log(`${chalk.gray('Category:')} ${info.category}`);
    }

    console.log(`${chalk.gray('Latest:')} ${chalk.green(info.latest.displayName)}`);
    console.log(`${chalk.gray('Versions:')} ${info.versions.length}`);

    console.log(chalk.yellow(`\nInstall:`));
    console.log(`  zeus install ${info.name}`);
    console.log(`  zeus install ${info.name} ${info.latest.version}`);

    console.log(chalk.gray('\nAvailable versions:'));
    info.versions.forEach(v => console.log(`  • ${v.displayName}`));

    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error loading package info: ${error}`));
  }
}
