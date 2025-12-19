import * as fs from 'fs-extra';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { MetadataTracker } from '../../utils/metadata-tracker';

export async function project_uninstallCommand(projectName: string): Promise<void> {
  try {
    const installed = await MetadataTracker.isInstalled(projectName, 'project');
    if (!installed) {
      console.log(chalk.yellow(`⚠️  Project '${projectName}' is not installed.`));
      return;
    }

    if (process.stdin.isTTY) {
      const { confirm } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Uninstall ${installed.fullName} from ${installed.installedPath}?`,
          default: false
        }
      ]);

      if (!confirm) {
        console.log(chalk.gray('Uninstall cancelled.'));
        return;
      }
    }

    await fs.remove(installed.installedPath);
    await MetadataTracker.removeInstallation(projectName, 'project');

    console.log(chalk.green(`✅ Uninstalled ${installed.fullName}`));
  } catch (error) {
    console.error(chalk.red(`❌ Error uninstalling project: ${error}`));
  }
}
