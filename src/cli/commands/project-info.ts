import chalk from 'chalk';
import { getItemInfo } from '../../utils/catalog';

export async function project_infoCommand(projectName: string): Promise<void> {
  try {
    const info = await getItemInfo('project', projectName);

    if (!info) {
      console.log(chalk.red(`❌ Project '${projectName}' not found.`));
      return;
    }

    console.log(chalk.cyan(`\nℹ️  Project Info: ${chalk.bold(info.name)}\n`));
    console.log(`${chalk.gray('Description:')} ${info.description}`);
    console.log(`${chalk.gray('Latest:')} ${chalk.green(info.latest.displayName)}`);
    console.log(`${chalk.gray('Versions:')} ${info.versions.length}`);

    console.log(chalk.yellow(`\nInstall:`));
    console.log(`  zeus project install ${info.name}`);

    console.log(chalk.gray('\nAvailable versions:'));
    info.versions.forEach(v => console.log(`  • ${v.displayName}`));

    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error loading project info: ${error}`));
  }
}
