import chalk from 'chalk';
import * as fs from 'fs-extra';
import * as path from 'path';
import { getItemInfo, normalizeVersionArg, resolveItemVersionDir } from '../../utils/catalog';

export async function project_showCommand(projectName: string, versionArg?: string): Promise<void> {
  try {
    const info = await getItemInfo('project', projectName);

    if (!info) {
      console.log(chalk.red(`❌ Project '${projectName}' not found.`));
      return;
    }

    const requested = normalizeVersionArg(versionArg);
    const target = requested
      ? info.versions.find(v => v.version === requested)
      : info.latest;

    if (!target) {
      console.log(chalk.red(`❌ Version '${versionArg}' not found for project '${projectName}'.`));
      console.log(chalk.gray('Available versions:'));
      info.versions.forEach(v => console.log(`  • ${v.displayName}`));
      return;
    }

    const versionDir = await resolveItemVersionDir('project', projectName, target.version);
    if (!versionDir) {
      console.log(chalk.red(`❌ Could not locate files for ${target.displayName}.`));
      return;
    }

    console.log(chalk.cyan(`\n📄 ${target.displayName}\n`));
    console.log(`${chalk.gray('Description:')} ${info.description}`);
    console.log(`${chalk.gray('Path:')} ${versionDir}`);

    const readmePath = path.join(versionDir, 'README.md');

    if (await fs.pathExists(readmePath)) {
      const readme = await fs.readFile(readmePath, 'utf8');
      const excerpt = takeFirstLines(readme, 60);
      console.log(chalk.yellow('\nREADME (excerpt):\n'));
      process.stdout.write(excerpt + (excerpt.endsWith('\n') ? '' : '\n'));
    }

    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error showing project: ${error}`));
  }
}

function takeFirstLines(input: string, maxLines: number): string {
  const lines = input.split(/\r?\n/);
  return lines.slice(0, maxLines).join('\n');
}
