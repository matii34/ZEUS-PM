import chalk from 'chalk';
import { getItemInfo, listCatalogItems, listItemVersions } from '../../utils/catalog';

export async function projectListCommand(projectName?: string): Promise<void> {
  try {
    if (projectName) {
      await listProjectVersions(projectName);
      return;
    }

    await listAllProjects();
  } catch (error) {
    console.error(chalk.red(`❌ Error listing projects: ${error}`));
  }
}

async function listAllProjects(): Promise<void> {
  const projects = await listCatalogItems('project');

  console.log(chalk.cyan(`\n📁 Available Projects:\n`));

  if (projects.length === 0) {
    console.log(chalk.yellow('No projects found.'));
    return;
  }

  const infos = (await Promise.all(projects.map(p => getItemInfo('project', p)))).filter(Boolean);

  infos.sort((a, b) => (a!.name).localeCompare(b!.name));

  infos.forEach((project, index) => {
    if (!project) {
      return;
    }

    const number = chalk.gray(`${index + 1}.`);
    const name = chalk.cyan(project.name);
    const versions = chalk.yellow(`${project.versions.length} versions`);

    console.log(`${number} ${name} ${versions}`);
    console.log(`    Latest: ${chalk.green(project.latest.displayName)}`);
    console.log();
  });

  console.log(chalk.gray(`Total: ${infos.length} projects`));
  console.log(chalk.gray('Use "zeus project list <project-name>" to see specific versions.\n'));
}

async function listProjectVersions(projectName: string): Promise<void> {
  const versions = await listItemVersions('project', projectName);

  if (versions.length === 0) {
    console.log(chalk.red(`❌ Project '${projectName}' not found.`));
    console.log(chalk.yellow('\nAvailable projects:'));
    await listAllProjects();
    return;
  }

  const info = await getItemInfo('project', projectName);

  console.log(chalk.cyan(`\n📁 Available versions of ${projectName}:`));
  if (info?.description) {
    console.log(chalk.gray(`Description: ${info.description}`));
  }
  console.log();

  versions.forEach((v, index) => {
    const number = chalk.gray(`${index + 1}.`);
    const versionText = index === 0 ? chalk.green(`${v.displayName} (latest)`) : chalk.white(v.displayName);
    console.log(`${number} ${versionText}`);
  });

  console.log(chalk.gray(`\nTotal: ${versions.length} versions`));
  console.log(chalk.yellow(`\nInstall with: zeus project install ${projectName}\n`));
}
