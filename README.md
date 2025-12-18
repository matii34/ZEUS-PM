# Zeus Package Manager

A modern, cross-platform package manager CLI tool built with TypeScript for managing and installing packages from the ZEUS-PM repository.

![Zeus Package Manager](https://img.shields.io/badge/version-1.0.0-blue.svg)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue.svg)
![License](https://img.shields.io/badge/license-Apache--2.0-green.svg)

## 🏛️ Features

- **Simple CLI Interface**: Easy-to-use commands for package management
- **Package Discovery**: Advanced search functionality to find packages by name or keyword
- **Detailed Package Info**: View comprehensive package information including versions, descriptions, and changelogs
- **Installation Tracking**: Keep track of all installed packages with metadata
- **Update Management**: Check for outdated packages and update them seamlessly
- **Version Rollback**: Safely downgrade to previous versions when needed
- **Semantic Versioning**: Full support for semantic versioning (e.g., v1.0.0, v1.1.0)
- **Interactive Installation**: Choose installation locations with interactive prompts
- **Cross-Platform**: Works on Windows, macOS, and Linux
- **TypeScript**: Built with TypeScript for type safety and maintainability
- **Comprehensive Help**: Built-in help system with examples

## 📦 Available Commands

### Discovery & Information Commands

#### `zeus search <query>`
Search packages by name or keyword.

```bash
# Search for packages related to 'formatter'
zeus search formatter

# Search for packages containing 'build'
zeus search build
```

#### `zeus info <package-name>`
Get detailed information about a package.

```bash
# View detailed information about build-tools
zeus info build-tools
```

Shows:
- Package description
- Latest version
- Total versions available
- Author
- Install count
- Download size
- Keywords
- Available versions

#### `zeus show <package-name> [version]`
Show full details and changelog for a package version.

```bash
# Show details for latest version
zeus show build-tools

# Show details for specific version
zeus show build-tools v2.0.0
```

Shows:
- Version-specific description
- Changelog/release notes
- Version history
- Package metadata

### Package Management Commands

#### `zeus list [package-name]`
List all packages or versions of a specific package.

```bash
# List all available packages
zeus list

# List versions of a specific package
zeus list react-ui

# List with detailed information
zeus list -v
```

#### `zeus install <package-name> [version]`
Install a package (latest version if no version specified).

```bash
# Install latest version
zeus install react-ui

# Install specific version
zeus install react-ui v2.0.0

# Install specific version (without 'v' prefix)
zeus install react-ui 2.0.0

# Skip confirmation prompts
zeus install react-ui -y
```

#### `zeus uninstall <package-name>`
Uninstall a package.

```bash
# Uninstall package with confirmation
zeus uninstall react-ui

# Uninstall without confirmation
zeus uninstall react-ui -y
```

#### `zeus installed`
List all packages currently installed on your system.

```bash
# View all installed packages
zeus installed
```

Shows:
- Package name and version
- Installation location
- Date installed

#### `zeus update <package-name> [version]`
Update an installed package to a newer version.

```bash
# Update to latest version
zeus update build-tools

# Update to specific version
zeus update build-tools v2.1.0

# Skip confirmation prompts
zeus update build-tools -y
```

#### `zeus outdated`
Show which installed packages have newer versions available.

```bash
# Check for outdated packages
zeus outdated
```

Shows:
- Current version
- Available version
- Update command suggestion

#### `zeus rollback <package-name> <version>`
Downgrade an installed package to a previous version.

```bash
# Rollback to previous version
zeus rollback build-tools v2.0.0

# Skip confirmation prompts
zeus rollback build-tools v2.0.0 -y
```

### Utility Commands

#### `zeus version`
Show Zeus Package Manager version.

```bash
zeus version
```

#### `zeus help`
Display comprehensive help information.

```bash
zeus help
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 📖 Common Workflows

### Discovering and Installing Packages

```bash
# Search for packages
zeus search build

# Get detailed information
zeus info build-tools

# View specific version details
zeus show build-tools v2.0.0

# Install the package
zeus install build-tools
```

### Managing Installed Packages

```bash
# View installed packages
zeus installed

# Check for updates
zeus outdated

# Update a package
zeus update build-tools

# Rollback if needed
zeus rollback build-tools v2.0.0

# Uninstall a package
zeus uninstall build-tools
```

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ZEUS-PM
```

2. Install dependencies:
```bash
npm install
```

3. Build the TypeScript code:
```bash
npm run build
```

4. Install Zeus globally:
```bash
npm install -g .
```

5. Verify installation:
```bash
zeus version
```

### Development Installation

For development with hot reloading:

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev list
```

## 📁 Repository Structure

The Zeus Package Manager repository is organized as follows:

```
ZEUS-PM/
├── packages/                    # Package repository
│   ├── package-name-1/         # Package directory
│   │   ├── v1.0.0/            # Version directory (semantic versioning)
│   │   │   ├── package.json   # Package metadata
│   │   │   ├── index.js       # Main package file
│   │   │   └── README.md      # Package documentation
│   │   ├── v1.1.0/            # Another version
│   │   └── v2.0.0/            # Latest version
│   └── package-name-2/         # Another package
├── src/                        # Source code
│   ├── commands/              # CLI commands
│   │   ├── list.ts           # List command implementation
│   │   ├── install.ts        # Install command implementation
│   │   ├── uninstall.ts      # Uninstall command implementation
│   │   ├── installed.ts      # Installed packages command
│   │   ├── search.ts         # Search command implementation
│   │   ├── info.ts           # Package info command
│   │   ├── show.ts           # Package version details command
│   │   ├── update.ts         # Update command implementation
│   │   ├── outdated.ts       # Outdated packages command
│   │   ├── rollback.ts       # Rollback command implementation
│   │   ├── version.ts        # Version command implementation
│   │   └── help.ts           # Help command implementation
│   ├── utils/                # Utility classes
│   │   └── packageManager.ts # Core package management logic
│   ├── types/                # TypeScript type definitions
│   │   └── index.ts          # Type definitions
│   └── index.ts              # Main CLI entry point
├── package.json               # Project configuration
├── tsconfig.json             # TypeScript configuration
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## 📝 Adding Packages to the Repository

To add a new package to the ZEUS-PM repository:

1. Create a package directory in `packages/`:
```bash
mkdir packages/my-new-package
```

2. Create version directories using semantic versioning:
```bash
mkdir packages/my-new-package/v1.0.0
mkdir packages/my-new-package/v1.1.0
```

3. Add package files to each version:
   - `package.json` - Package metadata
   - `index.js` - Main package file
   - `README.md` - Package documentation (optional)

### Example Package Structure

For a package called `my-utils`:

```
packages/my-utils/v1.0.0/
├── package.json
├── index.js
└── README.md
```

### Package.json Template

```json
{
  "name": "my-package",
  "version": "1.0.0",
  "description": "My package description",
  "main": "index.js",
  "scripts": {
    "test": "jest"
  },
  "dependencies": {
    "some-dependency": "^1.0.0"
  },
  "keywords": ["utility", "helper", "tool"],
  "author": "Your Name",
  "license": "MIT",
  "installCount": 100,
  "downloadSize": "1.2 MB",
  "changelog": "Initial release with core functionality"
}
```

**Enhanced Metadata Fields:**
- `keywords`: Array of searchable keywords for `zeus search`
- `installCount`: Number of installations (for statistics)
- `downloadSize`: Human-readable package size
- `changelog`: Version-specific release notes

## 🔧 Development

### Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run dev` - Run in development mode with ts-node
- `npm run setup` - Build and link globally
- `npm run clean` - Remove build artifacts
- `npm run test` - Run tests

### Project Configuration

#### package.json
The main project configuration with dependencies and scripts.

#### tsconfig.json
TypeScript compiler configuration with strict type checking enabled.

### Adding New Commands

To add a new command:

1. Create a new file in `src/commands/` (e.g., `search.ts`)
2. Export an async function that handles the command logic
3. Register the command in `src/index.ts`
4. Add command options and help text

Example command structure:

```typescript
import chalk from 'chalk';
import { PackageManager } from '../utils/packageManager';
import { CommandOptions } from '../types';

export async function searchCommand(query: string, options?: CommandOptions): Promise<void> {
  try {
    // Command logic here
    console.log(chalk.blue(`Searching for: ${query}`));
  } catch (error) {
    console.error(chalk.red(`Error: ${error instanceof Error ? error.message : error}`));
    process.exit(1);
  }
}
```

## 🎯 Package Management Features

### Interactive Installation
The install command includes an interactive prompt to choose installation location:
- Current directory (`./installed`)
- Home directory (`~/.zeus-packages`)
- Custom path

### Version Management
- Automatic version detection from directory names
- Support for semantic versioning (v1.0.0, v1.1.0, etc.)
- Latest version detection and installation

### Configuration Management
- Automatic configuration file creation
- Tracking of installed packages
- Install history and metadata

## 🐛 Troubleshooting

### Common Issues

**Package not found**
```
Error: Package "package-name" not found in repository.
```
- Ensure the package directory exists in `packages/`
- Check that version directories follow semantic versioning (v1.0.0 format)

**Installation fails**
```
Error: Failed to install package
```
- Check file permissions
- Ensure sufficient disk space
- Verify package structure is correct

**Command not recognized**
```
Unknown command: some-command
```
- Use `zeus help` to see available commands
- Check for typos in command names

### Debug Mode

For verbose output, use the `--verbose` or `-v` flag where available:

```bash
zeus list -v
```

### Manual Package Verification

To manually verify package structure:

```bash
# Check package directory structure
ls -la packages/

# Verify package.json syntax
node -e "console.log(JSON.parse(require('fs').readFileSync('packages/my-package/v1.0.0/package.json', 'utf8')))"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style

- Follow TypeScript best practices
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Maintain consistent formatting

## 📜 License

This project is licensed under the Apache 2.0 License - see the [LICENSE](LICENSE) file for details.

## 🏗️ Architecture

The Zeus Package Manager follows a modular architecture:

- **Commands Layer**: Individual command implementations
- **Utils Layer**: Core business logic and package management
- **Types Layer**: TypeScript type definitions
- **Main Entry**: CLI setup and command routing

### Key Components

1. **PackageManager Class**: Handles package discovery, installation, and uninstallation
2. **Command Handlers**: Individual functions for each CLI command
3. **Configuration System**: Manages package installation metadata
4. **Interactive Prompts**: User-friendly installation location selection

## 🔮 Future Enhancements

- ✅ ~~Package search functionality~~ (Implemented)
- ✅ ~~Package updates and upgrades~~ (Implemented)
- ✅ ~~Installation tracking~~ (Implemented)
- Dependency resolution
- Repository synchronization
- Remote package repositories
- Package integrity verification
- Plugin system
- Windows/macOS native installers

---

**Built with ⚡ by the Zeus PM Team**
