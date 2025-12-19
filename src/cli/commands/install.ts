import * as path from 'path';
import * as fs from 'fs-extra';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { getItemInfo, normalizeVersionArg, resolveItemVersionDir } from '../../utils/catalog';
import { FileManager } from '../../utils/file-manager';
import { MetadataTracker } from '../../utils/metadata-tracker';
import { PathValidator } from '../../utils/path-validator';

interface InstallOptions {
  force?: boolean;
  path?: string;
}

export async function installCommand(
  packageName: string,
  versionArg?: string,
  options: InstallOptions = {}
): Promise<void> {
  try {
    console.log(chalk.cyan(`\n📦 Installing package: ${packageName}`));

    const info = await getItemInfo('package', packageName);
    if (!info) {
      console.log(chalk.red(`❌ Package '${packageName}' not found.`));
      return;
    }

    const requestedVersion = normalizeVersionArg(versionArg);
    const targetVersion = requestedVersion ?? info.latest.version;

    const versionExists = info.versions.some(v => v.version === targetVersion);
    if (!versionExists) {
      console.log(chalk.red(`❌ Version '${versionArg}' not found for package '${packageName}'.`));
      console.log(chalk.gray('Available versions:'));
      info.versions.forEach(v => console.log(`  • ${v.displayName}`));
      return;
    }

    if (!requestedVersion) {
      console.log(chalk.yellow(`Installing latest version: ${targetVersion}`));
    }

    const existing = await MetadataTracker.isInstalled(packageName, 'package');
    if (existing && !options.force) {
      console.log(chalk.yellow(`⚠️  Package '${packageName}' is already installed (${existing.fullName}).`));

      if (process.stdin.isTTY) {
        const { action } = await inquirer.prompt([
          {
            type: 'list',
            name: 'action',
            message: 'What would you like to do?',
            choices: ['Reinstall', 'Cancel']
          }
        ]);

        if (action === 'Cancel') {
          console.log(chalk.gray('Installation cancelled.'));
          return;
        }
      }
    }

    const basePath = await resolveInstallBasePath(options.path, packageName);
    if (!basePath) {
      return;
    }

    const sourceDir = await resolveItemVersionDir('package', packageName, targetVersion);
    if (!sourceDir) {
      console.log(chalk.red(`❌ Could not locate source files for ${packageName}-v${targetVersion}.`));
      return;
    }

    const installDir = path.join(basePath, packageName);

    await fs.ensureDir(basePath);
    await fs.remove(installDir);
    await FileManager.copyDir(sourceDir, installDir);

    await MetadataTracker.trackInstallation({
      name: packageName,
      version: targetVersion,
      fullName: `${packageName}-v${targetVersion}`,
      installedPath: installDir,
      installationDate: new Date().toISOString(),
      type: 'package'
    });

    console.log(chalk.green(`\n✅ Successfully installed ${packageName} v${targetVersion}`));
    console.log(chalk.gray(`Installed to: ${installDir}`));
    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error installing package: ${error}`));
  }
}

async function resolveInstallBasePath(cliPath: string | undefined, packageName: string): Promise<string | null> {
  let basePath = cliPath;

  if (!basePath) {
    if (!process.stdin.isTTY) {
      basePath = path.join(process.cwd(), 'zeus-installed');
    } else {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'basePath',
          message: 'Where would you like to install? (base directory)',
          default: path.join(process.cwd(), 'zeus-installed')
        }
      ]);

      basePath = answers.basePath;
    }
  }

  if (!basePath) {
    return null;
  }

  const validation = PathValidator.validateInstallationPath(basePath);
  if (!validation.isValid || !validation.normalizedPath) {
    console.log(chalk.red('❌ Invalid installation path:'));
    validation.errors.forEach(e => console.log(`  • ${e}`));
    return null;
  }

  // Ensure we can create it (best-effort)
  const created = PathValidator.createDirectoryIfNotExists(validation.normalizedPath);
  if (!created.success) {
    console.log(chalk.red(`❌ Unable to create installation directory: ${created.error ?? 'Unknown error'}`));
    return null;
  }

  // Use base path exactly; install goes under <base>/<packageName>
  console.log(chalk.gray(`Installing into: ${path.join(validation.normalizedPath, packageName)}`));
  return validation.normalizedPath;
}
