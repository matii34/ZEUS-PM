#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { listCommand } from './commands/list';
import { installCommand } from './commands/install';
import { uninstallCommand } from './commands/uninstall';
import { versionCommand } from './commands/version';
import { helpCommand } from './commands/help';

const program = new Command();

program
  .name('zeus')
  .description('Zeus Package Manager - A CLI tool for managing packages from the ZEUS-PM repository')
  .version('1.0.0');

// Register commands
program
  .command('list [package-name]')
  .description('List all packages or versions of a specific package')
  .option('-v, --verbose', 'Show detailed information')
  .action((packageName, options) => listCommand(packageName, options));

program
  .command('install [package-name] [version]')
  .description('Install a package (latest version if no version specified)')
  .option('-y, --yes', 'Skip confirmation prompts')
  .action((packageName, version, options) => installCommand(packageName, version, options));

program
  .command('uninstall <package-name>')
  .description('Uninstall a package')
  .option('-y, --yes', 'Skip confirmation prompts')
  .action((packageName, options) => uninstallCommand(packageName, options));

program
  .command('version')
  .description('Show Zeus Package Manager version')
  .action(versionCommand);

program
  .command('help')
  .description('Display help information')
  .action(helpCommand);

// Handle unknown commands
program.on('command:*', () => {
  console.error(chalk.red(`\nUnknown command: ${program.args[0]}`));
  console.log('See --help for available commands.\n');
  process.exit(1);
});

program.parse(process.argv);
