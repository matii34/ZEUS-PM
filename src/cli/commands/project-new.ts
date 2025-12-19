import * as fs from 'fs-extra';
import * as path from 'path';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { getUserProjectsDir } from '../../utils/zeus-paths';
import { PathValidator } from '../../utils/path-validator';

const PROJECT_UPLOAD_PASSWORD = 'matin123';

export async function project_newCommand(): Promise<void> {
  try {
    if (!process.stdin.isTTY) {
      console.log(chalk.red('❌ Project upload requires an interactive terminal.'));
      return;
    }

    const { password } = await inquirer.prompt([
      {
        type: 'password',
        name: 'password',
        message: 'Enter upload password:',
        mask: '*'
      }
    ]);

    if (password !== PROJECT_UPLOAD_PASSWORD) {
      console.log(chalk.red('❌ Wrong password - contact the dev.'));
      return;
    }

    const { sourcePath } = await inquirer.prompt([
      {
        type: 'input',
        name: 'sourcePath',
        message: 'Project version folder path to upload (e.g., /path/to/matin-v4):',
        validate: async (value: string) => {
          const validation = PathValidator.validatePath(value);
          if (!validation.isValid || !validation.normalizedPath) {
            return validation.errors.join(', ');
          }

          const exists = await fs.pathExists(validation.normalizedPath);
          if (!exists) {
            return 'Path does not exist';
          }

          const stat = await fs.stat(validation.normalizedPath);
          if (!stat.isDirectory()) {
            return 'Path must be a directory';
          }

          return true;
        }
      }
    ]);

    const normalizedSource = path.resolve(path.normalize(sourcePath));

    const inferred = inferNameAndVersionFromFolder(path.basename(normalizedSource));

    let projectName = inferred?.name;
    let version = inferred?.version;

    if (!projectName || !version) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'projectName',
          message: 'Project name (e.g., matin):',
          validate: (v: string) => (v.trim() ? true : 'Project name is required')
        },
        {
          type: 'input',
          name: 'version',
          message: 'Version (e.g., 4):',
          validate: (v: string) => (v.trim() ? true : 'Version is required')
        }
      ]);

      projectName = answers.projectName.trim();
      version = answers.version.trim().startsWith('v') ? answers.version.trim().slice(1) : answers.version.trim();
    }

    if (!projectName || !version) {
      console.log(chalk.red('❌ Could not determine project name/version.'));
      return;
    }

    const projectsRoot = getUserProjectsDir();
    const destProjectDir = path.join(projectsRoot, projectName);
    const destVersionDir = path.join(destProjectDir, `${projectName}-v${version}`);

    if (await fs.pathExists(destVersionDir)) {
      console.log(chalk.red(`❌ Version already exists: ${projectName}-v${version}`));
      return;
    }

    await fs.ensureDir(destProjectDir);
    await fs.copy(normalizedSource, destVersionDir);

    console.log(chalk.green(`✅ Uploaded ${projectName}-v${version} to ${destVersionDir}`));
  } catch (error) {
    console.error(chalk.red(`❌ Error uploading project: ${error}`));
  }
}

function inferNameAndVersionFromFolder(folderName: string): { name: string; version: string } | null {
  const match = folderName.match(/^(.+?)-v(.+)$/i);
  if (!match?.[1] || !match?.[2]) {
    return null;
  }

  return {
    name: match[1],
    version: match[2]
  };
}
