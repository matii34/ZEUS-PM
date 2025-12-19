import chalk from 'chalk';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function project_installedCommand(): Promise<void> {
  try {
    console.log(chalk.cyan('\n📁 Installed Projects:\n'));

    const installedProjects = await MetadataTracker.getInstalledProjects();

    if (installedProjects.length === 0) {
      console.log(chalk.yellow('No projects installed.'));
      return;
    }

    installedProjects.forEach((project, index) => {
      const number = chalk.gray(`${index + 1}.`);
      const name = chalk.cyan(project.fullName);
      const p = chalk.gray(project.installedPath);
      const date = new Date(project.installationDate).toLocaleDateString();

      console.log(`${number} ${name}`);
      console.log(`    Path: ${p}`);
      console.log(`    Installed: ${date}`);
      console.log();
    });

    console.log(chalk.gray(`Total: ${installedProjects.length} projects installed`));
    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error listing installed projects: ${error}`));
  }
}
