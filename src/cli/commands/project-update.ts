import * as fs from 'fs-extra';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { getItemInfo, resolveItemVersionDir } from '../../utils/catalog';
import { FileManager } from '../../utils/file-manager';
import { MetadataTracker } from '../../utils/metadata-tracker';
import { VersionParser } from '../../utils/version-parser';

export async function project_updateCommand(projectName: string): Promise<void> {
  try {
    const installed = await MetadataTracker.isInstalled(projectName, 'project');
    if (!installed) {
      console.log(chalk.yellow(`⚠️  Project '${projectName}' is not installed.`));
      return;
    }

    const info = await getItemInfo('project', projectName);
    if (!info) {
      console.log(chalk.red(`❌ Project '${projectName}' not found in catalog.`));
      return;
    }

    if (installed.version === info.latest.version) {
      console.log(chalk.green(`✅ ${installed.fullName} is already up to date.`));
      return;
    }

    let targetVersion = info.latest.version;

    if (process.stdin.isTTY) {
      const newer = info.versions
        .filter(v => VersionParser.isNewerVersion(installed.version, v.version))
        .map(v => ({ name: v.displayName, value: v.version }));

      const { selected } = await inquirer.prompt([
        {
          type: 'list',
          name: 'selected',
          message: `Update ${projectName} from v${installed.version} to:`,
          choices: newer.length > 0 ? newer : [{ name: info.latest.displayName, value: info.latest.version }],
          default: info.latest.version
        }
      ]);

      targetVersion = selected;
    }

    const sourceDir = await resolveItemVersionDir('project', projectName, targetVersion);
    if (!sourceDir) {
      console.log(chalk.red(`❌ Could not locate source files for ${projectName}-v${targetVersion}.`));
      return;
    }

    console.log(chalk.cyan(`\n⬆️  Updating ${projectName}: ${chalk.yellow(installed.version)} → ${chalk.green(targetVersion)}`));

    await fs.remove(installed.installedPath);
    await FileManager.copyDir(sourceDir, installed.installedPath);

    await MetadataTracker.trackInstallation({
      name: projectName,
      version: targetVersion,
      fullName: `${projectName}-v${targetVersion}`,
      installedPath: installed.installedPath,
      installationDate: new Date().toISOString(),
      type: 'project'
    });

    console.log(chalk.green(`✅ Updated ${projectName} to v${targetVersion}`));
  } catch (error) {
    console.error(chalk.red(`❌ Error updating project: ${error}`));
  }
}
