import chalk from 'chalk';

export function versionCommand(): void {
  console.log(chalk.blue('\n🏛️  Zeus Package Manager'));
  console.log(chalk.gray('Version: 1.0.0'));
  console.log(chalk.gray('Built with TypeScript for cross-platform compatibility'));
  console.log(chalk.gray('Licensed under Apache 2.0'));
  console.log('');
}
