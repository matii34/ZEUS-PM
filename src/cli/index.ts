#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';

import { listCommand } from './commands/list';
import { installCommand } from './commands/install';
import { searchCommand } from './commands/search';
import { infoCommand } from './commands/info';
import { showCommand } from './commands/show';
import { uninstallCommand } from './commands/uninstall';
import { updateCommand } from './commands/update';
import { installedCommand } from './commands/installed';
import { outdatedCommand } from './commands/outdated';
import { rollbackCommand } from './commands/rollback';

// Project commands
import { projectListCommand } from './commands/project-list';
import { project_installCommand } from './commands/project-install';
import { project_searchCommand } from './commands/project-search';
import { project_infoCommand } from './commands/project-info';
import { project_showCommand } from './commands/project-show';
import { project_installedCommand } from './commands/project-installed';
import { project_updateCommand } from './commands/project-update';
import { project_outdatedCommand } from './commands/project-outdated';
import { project_rollbackCommand } from './commands/project-rollback';
import { project_uninstallCommand } from './commands/project-uninstall';
import { project_newCommand } from './commands/project-new';

const pkg: { version?: string } = require('../../package.json');
const zeusVersion = pkg.version ?? '0.0.0';

const program = new Command();

program
  .name('zeus')
  .description('Complete Zeus Package & Project Manager with versioned structure')
  .version(zeusVersion);

program
  .command('version')
  .description('Show zeus version')
  .action(() => {
    console.log(zeusVersion);
  });

// Package commands
program
  .command('list')
  .description('Show all available packages')
  .argument('[package-name]', 'Show versions for specific package')
  .action(listCommand);

program
  .command('install')
  .description('Install a package')
  .argument('<package-name>', 'Package name to install')
  .argument('[version]', 'Specific version to install (optional)')
  .option('--path <path>', 'Base installation directory')
  .option('--force', 'Force reinstallation')
  .action(installCommand);

program
  .command('search')
  .description('Search for packages')
  .argument('<query>', 'Search query')
  .action(searchCommand);

program
  .command('info')
  .description('Show package information')
  .argument('<package-name>', 'Package name')
  .action(infoCommand);

program
  .command('show')
  .description('Show package details (defaults to latest version)')
  .argument('<package-name>', 'Package name')
  .argument('[version]', 'Package version (optional)')
  .action(showCommand);

program
  .command('uninstall')
  .description('Uninstall a package')
  .argument('<package-name>', 'Package name to uninstall')
  .action(uninstallCommand);

program
  .command('update')
  .description('Update a package')
  .argument('<package-name>', 'Package name to update')
  .argument('[version]', 'Specific version to update to (optional)')
  .action(updateCommand);

program
  .command('installed')
  .description('List all installed packages')
  .action(installedCommand);

program
  .command('outdated')
  .description('Show packages with available updates')
  .action(outdatedCommand);

program
  .command('rollback')
  .description('Rollback a package to previous version')
  .argument('<package-name>', 'Package name to rollback')
  .argument('[version]', 'Specific version to rollback to')
  .action(rollbackCommand);

// Project commands
const projectCommand = program
  .command('project')
  .description('Project management commands');

projectCommand
  .command('list')
  .description('Show all available projects')
  .argument('[project-name]', 'Show versions for specific project')
  .action(projectListCommand);

projectCommand
  .command('install')
  .description('Install a project with interactive version selection')
  .argument('<project-name>', 'Project name to install')
  .option('--path <path>', 'Base installation directory')
  .action(project_installCommand);

projectCommand
  .command('search')
  .description('Search for projects')
  .argument('<query>', 'Search query')
  .action(project_searchCommand);

projectCommand
  .command('info')
  .description('Show project information')
  .argument('<project-name>', 'Project name')
  .action(project_infoCommand);

projectCommand
  .command('show')
  .description('Show project details (defaults to latest version)')
  .argument('<project-name>', 'Project name')
  .argument('[version]', 'Project version (optional)')
  .action(project_showCommand);

projectCommand
  .command('installed')
  .description('List all installed projects')
  .action(project_installedCommand);

projectCommand
  .command('new')
  .description('Upload a new project version (password protected)')
  .action(project_newCommand);

projectCommand
  .command('update')
  .description('Update a project with interactive version selection')
  .argument('<project-name>', 'Project name to update')
  .action(project_updateCommand);

projectCommand
  .command('outdated')
  .description('Show projects with newer versions available')
  .action(project_outdatedCommand);

projectCommand
  .command('rollback')
  .description('Rollback a project to previous version')
  .argument('<project-name>', 'Project name to rollback')
  .argument('[version]', 'Specific version to rollback to')
  .action(project_rollbackCommand);

projectCommand
  .command('uninstall')
  .description('Uninstall a project')
  .argument('<project-name>', 'Project name to uninstall')
  .action(project_uninstallCommand);

// Handle command not found
program.on('command:*', (cmd) => {
  console.error(chalk.red(`\n❌ Unknown command: ${cmd[0]}`));
  console.log(chalk.yellow('\nAvailable commands:'));
  program.commands.forEach((command) => {
    console.log(`  ${chalk.cyan(command.name())} - ${command.description()}`);
  });
  console.log(chalk.yellow('\nFor project commands:'));
  console.log(`  zeus project <command> --help`);
  process.exit(1);
});

if (require.main === module) {
  program.parse(process.argv);
}

export { program };
