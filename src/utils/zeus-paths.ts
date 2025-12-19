import * as os from 'os';
import * as path from 'path';

export function getZeusRootDir(): string {
  return path.resolve(__dirname, '..', '..');
}

export function getPackagesDir(): string {
  return path.join(getZeusRootDir(), 'packages');
}

export function getProjectsDir(): string {
  return path.join(getZeusRootDir(), 'projects');
}

export function getUserDataDir(): string {
  return path.join(os.homedir(), '.zeuspm');
}

export function getUserProjectsDir(): string {
  return path.join(getUserDataDir(), 'projects');
}
