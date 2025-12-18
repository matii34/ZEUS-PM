import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';

export async function installedCommand(): Promise<void> {
  try {
    console.log(chalk.blue('\n📦 Installed Packages\n'));

    const installed = await PackageManager.listInstalledPackages();

    if (installed.length === 0) {
      console.log(chalk.yellow('No packages are currently installed'));
      console.log(chalk.gray('\nUse "zeus install <package-name>" to install a package\n'));
      return;
    }

    console.log(chalk.green(`Found ${installed.length} installed package${installed.length > 1 ? 's' : ''}:\n`));

    installed.forEach((pkg, index) => {
      console.log(chalk.cyan(`${index + 1}. ${pkg.name}`) + chalk.gray(` @ ${pkg.version}`));
      console.log(chalk.gray(`   Location: ${pkg.installPath}`));
      
      const installDate = typeof pkg.installDate === 'string' 
        ? new Date(pkg.installDate) 
        : pkg.installDate;
      
      if (installDate && !isNaN(installDate.getTime())) {
        console.log(chalk.gray(`   Installed: ${installDate.toLocaleString()}`));
      }
      console.log('');
    });

    console.log(chalk.gray('Use "zeus outdated" to check for available updates'));
    console.log(chalk.gray('Use "zeus uninstall <package-name>" to remove a package\n'));
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
