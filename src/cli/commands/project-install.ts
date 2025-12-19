import * as path from 'path';
import * as fs from 'fs-extra';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { getItemInfo, resolveItemVersionDir } from '../../utils/catalog';
import { FileManager } from '../../utils/file-manager';
import { MetadataTracker } from '../../utils/metadata-tracker';
import { PathValidator } from '../../utils/path-validator';

interface ProjectInstallOptions {
  path?: string;
}

export async function project_installCommand(projectName: string, options: ProjectInstallOptions = {}): Promise<void> {
  try {
    console.log(chalk.cyan(`\n📁 Installing project: ${projectName}`));

    const info = await getItemInfo('project', projectName);
    if (!info) {
      console.log(chalk.red(`❌ Project '${projectName}' not found.`));
      return;
    }

    console.log(chalk.gray(`Found ${info.versions.length} versions`));

    const { selectedVersion } = await inquirer.prompt([
      {
        type: 'list',
        name: 'selectedVersion',
        message: 'Which version would you like to install?',
        choices: info.versions.map(v => ({ name: v.displayName, value: v.version }))
      }
    ]);

    let basePath = options.path;

    if (!basePath) {
      const { customPath } = await inquirer.prompt([
        {
          type: 'input',
          name: 'customPath',
          message: 'Where would you like to install? (base directory)',
          default: process.cwd()
        }
      ]);

      basePath = customPath;
    }

    if (!basePath) {
      return;
    }

    const validation = PathValidator.validateInstallationPath(basePath);
    if (!validation.isValid || !validation.normalizedPath) {
      console.log(chalk.red('❌ Invalid installation path:'));
      validation.errors.forEach(e => console.log(`  • ${e}`));
      return;
    }

    const created = PathValidator.createDirectoryIfNotExists(validation.normalizedPath);
    if (!created.success) {
      console.log(chalk.red(`❌ Unable to create installation directory: ${created.error ?? 'Unknown error'}`));
      return;
    }

    const sourceDir = await resolveItemVersionDir('project', projectName, selectedVersion);
    if (!sourceDir) {
      console.log(chalk.red(`❌ Could not locate source files for ${projectName}-v${selectedVersion}.`));
      return;
    }

    const finalInstallPath = path.join(validation.normalizedPath, projectName, `${projectName}-v${selectedVersion}`);

    await fs.ensureDir(path.dirname(finalInstallPath));
    await fs.remove(finalInstallPath);
    await FileManager.copyDir(sourceDir, finalInstallPath);

    await MetadataTracker.trackInstallation({
      name: projectName,
      version: selectedVersion,
      fullName: `${projectName}-v${selectedVersion}`,
      installedPath: finalInstallPath,
      installationDate: new Date().toISOString(),
      type: 'project'
    });

    console.log(chalk.green(`\n✅ ${projectName}-v${selectedVersion} installed to ${finalInstallPath}`));
    console.log(chalk.cyan(`\n🎉 Installation completed successfully!`));
    console.log(chalk.yellow(`\nNext steps:`));
    console.log(`  cd ${finalInstallPath}`);
    console.log(`  npm install`);
    console.log(`  npm start`);
    console.log();
  } catch (error) {
    console.error(chalk.red(`❌ Error installing project: ${error}`));
  }
}
