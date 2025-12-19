import chalk from 'chalk';
import { getItemInfo, listCatalogItems, listItemVersions } from '../../utils/catalog';

export async function listCommand(packageName?: string): Promise<void> {
  try {
    if (packageName) {
      await listPackageVersions(packageName);
      return;
    }

    await listAllPackages();
  } catch (error) {
    console.error(chalk.red(`❌ Error listing packages: ${error}`));
  }
}

async function listAllPackages(): Promise<void> {
  const packages = await listCatalogItems('package');

  console.log(chalk.cyan(`\n📦 Available Packages:\n`));

  if (packages.length === 0) {
    console.log(chalk.yellow('No packages found.'));
    return;
  }

  const infos = (await Promise.all(packages.map(p => getItemInfo('package', p)))).filter(Boolean);

  infos.sort((a, b) => (a!.name).localeCompare(b!.name));

  infos.forEach((pkg, index) => {
    if (!pkg) {
      return;
    }

    const number = chalk.gray(`${index + 1}.`);
    const name = chalk.cyan(pkg.name);
    const versions = chalk.yellow(`${pkg.versions.length} versions`);
    const category = pkg.category ? chalk.gray(`(${pkg.category})`) : chalk.gray('(general)');

    console.log(`${number} ${name} ${versions} ${category}`);
    console.log(`    Latest: ${chalk.green(pkg.latest.version)}`);
    console.log();
  });

  console.log(chalk.gray(`Total: ${infos.length} packages`));
  console.log(chalk.gray('Use "zeus list <package-name>" to see specific versions.\n'));
}

async function listPackageVersions(packageName: string): Promise<void> {
  const versions = await listItemVersions('package', packageName);

  if (versions.length === 0) {
    console.log(chalk.red(`❌ Package '${packageName}' not found.`));
    console.log(chalk.yellow('\nAvailable packages:'));
    await listAllPackages();
    return;
  }

  const info = await getItemInfo('package', packageName);

  console.log(chalk.cyan(`\n📦 Available versions of ${packageName}:`));
  if (info?.category) {
    console.log(chalk.gray(`Category: ${info.category}`));
  }
  if (info?.description) {
    console.log(chalk.gray(`Description: ${info.description}`));
  }
  console.log();

  versions.forEach((v, index) => {
    const number = chalk.gray(`${index + 1}.`);
    const versionText = index === 0 ? chalk.green(`${v.displayName} (latest)`) : chalk.white(v.displayName);
    console.log(`${number} ${versionText}`);
  });

  console.log(chalk.gray(`\nTotal: ${versions.length} versions`));
  console.log(chalk.yellow(`\nInstall with: zeus install ${packageName}`));
  console.log(chalk.yellow(`Or specific version: zeus install ${packageName} ${versions[versions.length - 1].version}\n`));
}
