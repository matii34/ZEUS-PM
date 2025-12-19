import * as path from 'path';
import * as fs from 'fs-extra';
import { FileManager } from './file-manager';
import { VersionParser } from './version-parser';
import { getPackagesDir, getProjectsDir, getUserProjectsDir } from './zeus-paths';

export type CatalogType = 'package' | 'project';

export interface VersionEntry {
  version: string;
  folderName: string;
  displayName: string;
  rootDir: string;
}

export interface CatalogItemInfo {
  name: string;
  description: string;
  category?: string;
  versions: VersionEntry[];
  latest: VersionEntry;
}

function getCatalogRoots(type: CatalogType): string[] {
  if (type === 'package') {
    return [getPackagesDir()];
  }

  // Projects can be extended by user uploads without modifying the package install.
  return [getProjectsDir(), getUserProjectsDir()];
}

export async function listCatalogItems(type: CatalogType): Promise<string[]> {
  const roots = getCatalogRoots(type);
  const items = new Set<string>();

  for (const root of roots) {
    if (!await FileManager.exists(root)) {
      continue;
    }

    const entries = await fs.readdir(root);

    for (const entry of entries) {
      const p = path.join(root, entry);
      try {
        const stat = await fs.stat(p);
        if (stat.isDirectory()) {
          items.add(entry);
        }
      } catch {
        // ignore
      }
    }
  }

  return Array.from(items).sort((a, b) => a.localeCompare(b));
}

export async function listItemVersions(type: CatalogType, name: string): Promise<VersionEntry[]> {
  const roots = getCatalogRoots(type);

  // De-dupe by version; prefer user roots, then "-v" folders.
  const byVersion = new Map<string, { folderName: string; rootDir: string; preferScore: number }>();

  for (const root of roots) {
    const itemDir = path.join(root, name);
    if (!await FileManager.exists(itemDir)) {
      continue;
    }

    const dirs = await fs.readdir(itemDir);

    for (const dir of dirs) {
      const dirPath = path.join(itemDir, dir);

      let stat;
      try {
        stat = await fs.stat(dirPath);
      } catch {
        continue;
      }

      if (!stat.isDirectory()) {
        continue;
      }

      const version = VersionParser.extractVersionFromFolder(dir, name);
      if (!version || !VersionParser.isValidVersion(version)) {
        continue;
      }

      const isVPrefixed = dir.toLowerCase().startsWith(`${name.toLowerCase()}-v`);
      const isUserRoot = root === getUserProjectsDir();

      const preferScore = (isUserRoot ? 10 : 0) + (isVPrefixed ? 2 : 1);

      const existing = byVersion.get(version);
      if (!existing || preferScore > existing.preferScore) {
        byVersion.set(version, { folderName: dir, rootDir: root, preferScore });
      }
    }
  }

  const entries: VersionEntry[] = Array.from(byVersion.entries()).map(([version, meta]) => {
    return {
      version,
      folderName: meta.folderName,
      displayName: `${name}-v${version}`,
      rootDir: meta.rootDir
    };
  });

  entries.sort((a, b) => VersionParser.compareVersions(b.version, a.version));
  return entries;
}

export async function getItemInfo(type: CatalogType, name: string): Promise<CatalogItemInfo | null> {
  const versions = await listItemVersions(type, name);
  if (versions.length === 0) {
    return null;
  }

  const latest = versions[0];
  const latestDir = path.join(latest.rootDir, name, latest.folderName);

  let description = type === 'package' ? 'Package' : 'Project template';
  let category: string | undefined;

  const packageJsonPath = path.join(latestDir, 'package.json');
  if (await FileManager.exists(packageJsonPath)) {
    try {
      const packageJson = await FileManager.readJSON(packageJsonPath);
      description = packageJson.description || description;
      if (type === 'package') {
        category = packageJson.category || category;
      }
    } catch {
      // ignore
    }
  }

  return {
    name,
    description,
    category,
    versions,
    latest
  };
}

export async function resolveItemVersionDir(type: CatalogType, name: string, version: string): Promise<string | null> {
  const normalized = normalizeVersionArg(version);
  if (!normalized) {
    return null;
  }

  const versions = await listItemVersions(type, name);
  const match = versions.find(v => normalizeVersionArg(v.version) === normalized);
  if (!match) {
    return null;
  }

  return path.join(match.rootDir, name, match.folderName);
}

export async function searchCatalog(type: CatalogType, query: string): Promise<CatalogItemInfo[]> {
  const items = await listCatalogItems(type);
  const lower = query.toLowerCase();
  const results: CatalogItemInfo[] = [];

  for (const name of items) {
    if (name.toLowerCase().includes(lower)) {
      const info = await getItemInfo(type, name);
      if (info) {
        results.push(info);
      }
      continue;
    }

    const info = await getItemInfo(type, name);
    if (!info) {
      continue;
    }

    const latestDir = await resolveItemVersionDir(type, name, info.latest.version);
    if (!latestDir) {
      continue;
    }

    const packageJsonPath = path.join(latestDir, 'package.json');
    if (await FileManager.exists(packageJsonPath)) {
      try {
        const packageJson = await FileManager.readJSON(packageJsonPath);
        const description = String(packageJson.description ?? '').toLowerCase();
        const keywords = Array.isArray(packageJson.keywords)
          ? packageJson.keywords.map((k: unknown) => String(k).toLowerCase())
          : [];

        if (description.includes(lower) || keywords.some((k: string) => k.includes(lower))) {
          results.push(info);
        }
      } catch {
        // ignore
      }
    }
  }

  return results;
}

export function normalizeVersionArg(version?: string): string | null {
  if (!version) {
    return null;
  }

  const trimmed = version.trim();
  if (!trimmed) {
    return null;
  }

  return trimmed.startsWith('v') ? trimmed.slice(1) : trimmed;
}
