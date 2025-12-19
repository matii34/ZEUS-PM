import * as path from 'path';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  normalizedPath?: string;
}

export class PathValidator {
  static validatePath(inputPath: string): ValidationResult {
    const errors: string[] = [];

    if (!inputPath || inputPath.trim() === '') {
      errors.push('Path cannot be empty');
    }

    let normalizedPath = '';

    try {
      normalizedPath = path.resolve(path.normalize(inputPath));

      if (process.platform === 'win32') {
        // Windows reserved characters: do not include path separators.
        const invalidChars = /[<>:"|?*]/;
        if (invalidChars.test(inputPath)) {
          errors.push('Path contains invalid characters');
        }

        const reservedNames = [
          'CON',
          'PRN',
          'AUX',
          'NUL',
          'COM1',
          'COM2',
          'COM3',
          'COM4',
          'COM5',
          'COM6',
          'COM7',
          'COM8',
          'COM9',
          'LPT1',
          'LPT2',
          'LPT3',
          'LPT4',
          'LPT5',
          'LPT6',
          'LPT7',
          'LPT8',
          'LPT9'
        ];

        const lastPart = normalizedPath.split(path.sep).filter(Boolean).pop();
        if (lastPart && reservedNames.includes(lastPart.toUpperCase())) {
          errors.push(`Path cannot use reserved name: ${lastPart}`);
        }

        if (normalizedPath.length > 260) {
          errors.push('Path is too long (exceeds 260 characters)');
        }
      } else {
        // POSIX: only NUL is invalid; forward slashes are path separators.
        if (inputPath.includes('\0')) {
          errors.push('Path contains invalid characters');
        }
      }
    } catch (error) {
      errors.push(`Invalid path format: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      normalizedPath: errors.length === 0 ? normalizedPath : undefined
    };
  }

  static validateInstallationPath(basePath: string): ValidationResult {
    return this.validatePath(basePath);
  }

  static isWritableDirectory(dirPath: string): boolean {
    return dirPath.length > 0 && !dirPath.includes('..');
  }

  static createDirectoryIfNotExists(dirPath: string): { success: boolean; error?: string } {
    try {
      const fs = require('fs');

      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }
}
