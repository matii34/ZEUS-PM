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
  console.log(chalk.bold('  Discovery & Information:'));
  console.log(`  ${chalk.cyan('search <query>')}              Search packages by name or keyword`);
  console.log(`  ${chalk.cyan('info <package-name>')}         Get detailed information about a package`);
  console.log(`  ${chalk.cyan('show <package-name> [version]')}  Show full details and changelog for a version`);
  console.log(`  ${chalk.cyan('list [package-name]')}         List all packages or versions of a specific package`);
  console.log(`  ${chalk.cyan('  -v, --verbose')}             Show detailed information`);
  console.log('');
  console.log(chalk.bold('  Package Management:'));
  console.log(`  ${chalk.cyan('install <package-name> [version]')}  Install a package`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  ${chalk.cyan('uninstall <package-name>')}    Uninstall a package`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  ${chalk.cyan('update <package-name> [version]')}   Update an installed package`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  ${chalk.cyan('rollback <package-name> <version>')}  Downgrade to a previous version`);
  console.log(`  ${chalk.cyan('  -y, --yes')}                  Skip confirmation prompts`);
  console.log(`  ${chalk.cyan('installed')}                   List all installed packages`);
  console.log(`  ${chalk.cyan('outdated')}                    Show packages with newer versions available`);
  console.log('');
  console.log(chalk.bold('  Utility:'));
  console.log(`  ${chalk.cyan('version')}                     Show Zeus Package Manager version`);
  console.log(`  ${chalk.cyan('help')}                        Display this help information`);
  console.log('');

  console.log(chalk.yellow('EXAMPLES:'));
  console.log('');
  console.log(`  ${chalk.gray('# Search for packages')}`);
  console.log(`  ${chalk.green('zeus search formatter')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Get detailed package information')}`);
  console.log(`  ${chalk.green('zeus info build-tools')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Show package version details')}`);
  console.log(`  ${chalk.green('zeus show build-tools v2.0.0')}`);
  console.log('');
  console.log(`  ${chalk.gray('# List all available packages')}`);
  console.log(`  ${chalk.green('zeus list')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Install latest version of a package')}`);
  console.log(`  ${chalk.green('zeus install react-ui')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Install specific version')}`);
  console.log(`  ${chalk.green('zeus install react-ui v2.1.0')}`);
  console.log('');
  console.log(`  ${chalk.gray('# List installed packages')}`);
  console.log(`  ${chalk.green('zeus installed')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Check for outdated packages')}`);
  console.log(`  ${chalk.green('zeus outdated')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Update a package to latest version')}`);
  console.log(`  ${chalk.green('zeus update build-tools')}`);
  console.log('');
  console.log(`  ${chalk.gray('# Rollback to a previous version')}`);
  console.log(`  ${chalk.green('zeus rollback build-tools v2.0.0')}`);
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
