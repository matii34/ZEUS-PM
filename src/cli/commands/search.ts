import chalk from 'chalk';
import { searchCatalog } from '../../utils/catalog';

export async function searchCommand(query: string): Promise<void> {
  try {
    console.log(chalk.cyan(`\n🔍 Searching for packages: "${query}"\n`));

    const results = await searchCatalog('package', query);

    if (results.length === 0) {
      console.log(chalk.yellow('No packages found matching your search.'));
      return;
    }

    console.log(chalk.gray(`Found ${results.length} package(s):\n`));

    results.forEach((result, index) => {
      const number = chalk.gray(`${index + 1}.`);
      const name = chalk.cyan(result.name);
      const description = chalk.gray(result.description);
      const versions = chalk.yellow(`${result.versions.length} versions`);

      console.log(`${number} ${name} ${versions}`);
      console.log(`    ${description}`);
      console.log();
    });
  } catch (error) {
    console.error(chalk.red(`❌ Error searching packages: ${error}`));
  }
}
