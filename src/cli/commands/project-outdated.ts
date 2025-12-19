import chalk from 'chalk';
import { getItemInfo } from '../../utils/catalog';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function project_outdatedCommand(): Promise<void> {
  try {
    const installed = await MetadataTracker.getInstalledProjects();

    console.log(chalk.cyan('\n📁 Outdated Projects:\n'));

    if (installed.length === 0) {
      console.log(chalk.yellow('No projects installed.'));
      return;
    }

    const outdated: Array<{ name: string; current: string; latest: string }> = [];

    for (const proj of installed) {
      const info = await getItemInfo('project', proj.name);
      if (!info) {
        continue;
      }

      if (proj.version !== info.latest.version) {
        outdated.push({ name: proj.name, current: proj.version, latest: info.latest.version });
      }
    }

    if (outdated.length === 0) {
      console.log(chalk.green('All projects are up to date.'));
      return;
    }

    outdated.forEach((o, index) => {
      const number = chalk.gray(`${index + 1}.`);
      console.log(`${number} ${chalk.cyan(o.name)}  ${chalk.yellow(o.current)} → ${chalk.green(o.latest)}`);
    });

    console.log(chalk.gray(`\nTotal: ${outdated.length} outdated project(s)`));
    console.log(chalk.gray('Use "zeus project update <project-name>" to update.\n'));
  } catch (error) {
    console.error(chalk.red(`❌ Error checking outdated projects: ${error}`));
  }
}
