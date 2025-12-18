import chalk from 'chalk';

export function helpCommand(): void {
  console.log(chalk.blue('\n🏛️  Zeus Package Manager - Help'));
  console.log(chalk.gray('A CLI tool for managing packages from the ZEUS-PM repository'));
  console.log('');

  console.log(chalk.yellow('USAGE:'));
  console.log('  zeus <command> [options]');
  console.log('');

  console.log(chalk.yellow('COMMANDS:'));
  console.log('');
  console.log(`  ${chalk.cyan('list [package-name]')}         List all packages or versions of a specific package`);
  console.log(`  ${chalk.cyan('  -v, --verbose')}             Show detailed information`);
  console.log('');
  console.log(`  ${chalk.cyan('install <package-name> [version]')}  Install a package`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  Examples:`);
  console.log(`    ${chalk.gray('zeus install my-package')}              Install latest version`);
  console.log(`    ${chalk.gray('zeus install my-package v1.0.0')}      Install specific version`);
  console.log(`    ${chalk.gray('zeus install my-package 1.0.0')}       Install specific version (without v)`);
  console.log('');
  console.log(`  ${chalk.cyan('uninstall <package-name>')}    Uninstall a package`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  Example:`);
  console.log(`    ${chalk.gray('zeus uninstall my-package')}`);
  console.log('');
  console.log(`  ${chalk.cyan('version')}                     Show Zeus Package Manager version`);
  console.log(`  ${chalk.cyan('help')}                        Display this help information`);
  console.log('');

  console.log(chalk.yellow('EXAMPLES:'));
  console.log('');
  console.log(`  ${chalk.gray('# List all available packages')}`);
  console.log(`  ${chalk.green('zeus list')}`);
  console.log('');
  console.log(`  ${chalk.gray('# List versions of a specific package')}`);
  console.log(`  ${chalk.green('zeus list my-package')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Install latest version of a package')}`);
  console.log(`  ${chalk.green('zeus install react-ui')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Install specific version')}`);
  console.log(`  ${chalk.green('zeus install react-ui v2.1.0')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Uninstall a package')}`);
  console.log(`  ${chalk.green('zeus uninstall react-ui')}`);
  console.log('');

  console.log(chalk.yellow('ADDING PACKAGES:'));
  console.log('');
  console.log('To add packages to the repository, create a directory structure like:');
  console.log(chalk.gray('  packages/my-package/'));
  console.log(chalk.gray('  packages/my-package/v1.0.0/'));
  console.log(chalk.gray('  packages/my-package/v1.1.0/'));
  console.log(chalk.gray('  packages/my-package/v2.0.0/'));
  console.log('');
  console.log('Each version directory should contain:');
  console.log(chalk.gray('  - package.json (with metadata)'));
  console.log(chalk.gray('  - Package files and contents'));
  console.log(chalk.gray('  - README.md (optional, for instructions)'));
  console.log('');

  console.log(chalk.yellow('TROUBLESHOOTING:'));
  console.log('');
  console.log('  • Package not found: Ensure packages are in the packages/ directory');
  console.log('  • Installation fails: Check file permissions and disk space');
  console.log('  • Command not recognized: Use "zeus help" to see available commands');
  console.log('');

  console.log(chalk.gray('For more information, visit the project repository.'));
  console.log('');
}
