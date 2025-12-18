import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';

export async function outdatedCommand(): Promise<void> {
  try {
    console.log(chalk.blue('\n🔍 Checking for outdated packages...\n'));

    const outdated = await PackageManager.getOutdatedPackages();

    if (outdated.length === 0) {
      console.log(chalk.green('✅ All installed packages are up to date!'));
      console.log('');
      return;
    }

    console.log(chalk.yellow(`Found ${outdated.length} outdated package${outdated.length > 1 ? 's' : ''}:\n`));

    outdated.forEach((pkg, index) => {
      console.log(chalk.cyan(`${index + 1}. ${pkg.name}`));
      console.log(chalk.gray(`   Current: ${pkg.current}`));
      console.log(chalk.green(`   Available: ${pkg.latest}`));
      console.log(chalk.gray(`   Update: zeus update ${pkg.name}`));
      console.log('');
    });

    console.log(chalk.gray('Use "zeus update <package-name>" to update individual packages'));
    console.log(chalk.gray('Use "zeus info <package-name>" to see what\'s new\n'));
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
