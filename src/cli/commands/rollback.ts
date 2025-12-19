import * as fs from 'fs-extra';
import chalk from 'chalk';
import { getItemInfo, listItemVersions, normalizeVersionArg, resolveItemVersionDir } from '../../utils/catalog';
import { FileManager } from '../../utils/file-manager';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function rollbackCommand(packageName: string, versionArg?: string): Promise<void> {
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

    let targetVersion: string | null = null;

    if (requested) {
      targetVersion = requested;
    } else {
      const versions = await listItemVersions('package', packageName);
      const idx = versions.findIndex(v => v.version === installed.version);

      if (idx === -1) {
        console.log(chalk.red(`❌ Installed version (${installed.version}) is not present in available versions.`));
        return;
      }

      const next = versions[idx + 1];
      if (!next) {
        console.log(chalk.yellow('⚠️  No earlier version available to roll back to.'));
        return;
      }

      targetVersion = next.version;
    }

    if (!info.versions.some(v => v.version === targetVersion)) {
      console.log(chalk.red(`❌ Version '${versionArg}' not found for package '${packageName}'.`));
      return;
    }

    if (installed.version === targetVersion) {
      console.log(chalk.green(`✅ ${packageName} is already at v${targetVersion}.`));
      return;
    }

    const sourceDir = await resolveItemVersionDir('package', packageName, targetVersion);
    if (!sourceDir) {
      console.log(chalk.red(`❌ Could not locate source files for ${packageName}-v${targetVersion}.`));
      return;
    }

    console.log(chalk.cyan(`\n↩️  Rolling back ${packageName}: ${chalk.yellow(installed.version)} → ${chalk.green(targetVersion)}`));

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

    console.log(chalk.green(`✅ Rolled back ${packageName} to v${targetVersion}`));
  } catch (error) {
    console.error(chalk.red(`❌ Error rolling back package: ${error}`));
  }
}
