import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';

export async function searchCommand(query: string): Promise<void> {
  try {
    if (!query || query.trim() === '') {
      console.error(chalk.red('\n❌ Error: Search query is required'));
      console.log(chalk.gray('Usage: zeus search <query>'));
      console.log(chalk.gray('Example: zeus search formatter\n'));
      process.exit(1);
    }

    console.log(chalk.blue(`\n🔍 Searching for packages matching "${query}"...\n`));

    const results = await PackageManager.searchPackages(query);

    if (results.length === 0) {
      console.log(chalk.yellow(`No packages found matching "${query}"`));
      console.log(chalk.gray('\nTry using different keywords or check available packages with: zeus list\n'));
      return;
    }

    console.log(chalk.green(`Found ${results.length} package${results.length > 1 ? 's' : ''}:\n`));

    results.forEach((pkg, index) => {
      console.log(chalk.cyan(`${index + 1}. ${pkg.name}`) + chalk.gray(` (${pkg.latestVersion})`));
      if (pkg.description) {
        console.log(chalk.gray(`   ${pkg.description}`));
      }
      if (pkg.keywords && pkg.keywords.length > 0) {
        console.log(chalk.gray(`   Keywords: ${pkg.keywords.join(', ')}`));
      }
      console.log('');
    });

    console.log(chalk.gray('Use "zeus info <package-name>" for more details\n'));
  } catch (error: any) {
    console.error(chalk.red(`\n❌ Error: ${error.message}\n`));
    process.exit(1);
  }
}
