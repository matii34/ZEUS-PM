import chalk from 'chalk';
import * as fs from 'fs-extra';
import * as path from 'path';
import { getItemInfo, normalizeVersionArg, resolveItemVersionDir } from '../../utils/catalog';

export async function showCommand(packageName: string, versionArg?: string): Promise<void> {
  try {
    const info = await getItemInfo('package', packageName);

    if (!info) {
      console.log(chalk.red(`❌ Package '${packageName}' not found.`));
      return;
    }

    const requested = normalizeVersionArg(versionArg);
    const target = requested
      ? info.versions.find(v => v.version === requested)
      : info.latest;

    if (!target) {
      console.log(chalk.red(`❌ Version '${versionArg}' not found for package '${packageName}'.`));
      console.log(chalk.gray('Available versions:'));
      info.versions.forEach(v => console.log(`  • ${v.displayName}`));
      return;
    }

    const versionDir = await resolveItemVersionDir('package', packageName, target.version);
    if (!versionDir) {
      console.log(chalk.red(`❌ Could not locate files for ${target.displayName}.`));
      return;
    }

    console.log(chalk.cyan(`\n📄 ${target.displayName}\n`));
    console.log(`${chalk.gray('Description:')} ${info.description}`);
    if (info.category) {
      console.log(`${chalk.gray('Category:')} ${info.category}`);
    }
    console.log(`${chalk.gray('Path:')} ${versionDir}`);

    const readmePath = path.join(versionDir, 'README.md');
    const changelogPath = path.join(versionDir, 'CHANGELOG.md');

    if (await fs.pathExists(readmePath)) {
      const readme = await fs.readFile(readmePath, 'utf8');
      const excerpt = takeFirstLines(readme, 40);
      console.log(chalk.yellow('\nREADME (excerpt):\n'));
      process.stdout.write(excerpt + (excerpt.endsWith('\n') ? '' : '\n'));
    }

    if (await fs.pathExists(changelogPath)) {
      const changelog = await fs.readFile(changelogPath, 'utf8');
      const excerpt = takeFirstLines(changelog, 60);
      console.log(chalk.yellow('\nCHANGELOG (excerpt):\n'));
      process.stdout.write(excerpt + (excerpt.endsWith('\n') ? '' : '\n'));
    } else {
      console.log(chalk.gray('\nNo CHANGELOG.md found (some packages only provide notes in README).'));
    }

    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error showing package: ${error}`));
  }
}

function takeFirstLines(input: string, maxLines: number): string {
  const lines = input.split(/\r?\n/);
  return lines.slice(0, maxLines).join('\n');
}
