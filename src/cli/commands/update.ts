import * as fs from 'fs-extra';
import chalk from 'chalk';
import { getItemInfo, normalizeVersionArg, resolveItemVersionDir } from '../../utils/catalog';
import { FileManager } from '../../utils/file-manager';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function updateCommand(packageName: string, versionArg?: string): Promise<void> {
  try {
    const installed = await MetadataTracker.isInstalled(packageName, 'package');
    if (!installed) {
      console.log(chalk.yellow(`⚠️  Package '${packageName}' is not installed.`));
      return;
    }

    const info = await getItemInfo('package', packageName);
    if (!info) {
      console.log(chalk.red(`❌ Package '${packageName}' not found in catalog.`));
      return;
    }

    const requested = normalizeVersionArg(versionArg);
    const targetVersion = requested ?? info.latest.version;

    if (!info.versions.some(v => v.version === targetVersion)) {
      console.log(chalk.red(`❌ Version '${versionArg}' not found for package '${packageName}'.`));
      return;
    }

    if (installed.version === targetVersion) {
      console.log(chalk.green(`✅ ${installed.fullName} is already up to date.`));
      return;
    }

    const sourceDir = await resolveItemVersionDir('package', packageName, targetVersion);
    if (!sourceDir) {
      console.log(chalk.red(`❌ Could not locate source files for ${packageName}-v${targetVersion}.`));
      return;
    }

    console.log(chalk.cyan(`\n⬆️  Updating ${packageName}: ${chalk.yellow(installed.version)} → ${chalk.green(targetVersion)}`));

    await fs.remove(installed.installedPath);
    await FileManager.copyDir(sourceDir, installed.installedPath);

    await MetadataTracker.trackInstallation({
      name: packageName,
      version: targetVersion,
      fullName: `${packageName}-v${targetVersion}`,
      installedPath: installed.installedPath,
      installationDate: new Date().toISOString(),
      type: 'package'
    });

    console.log(chalk.green(`✅ Updated ${packageName} to v${targetVersion}`));
  } catch (error) {
    console.error(chalk.red(`❌ Error updating package: ${error}`));
  }
}
