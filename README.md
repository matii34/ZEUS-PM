# ZEUS-PM Package Repository

Welcome to the ZEUS-PM (Package Manager) repository! This repository contains a collection of popular, well-maintained packages ready for installation via the ZEUS package manager.

## Overview

ZEUS-PM is a modern package manager with support for managing and installing software packages. This repository serves as the official package registry, containing 10 diverse packages across multiple categories:

- **Development Tools**: build-tools, code-formatter, test-runner
- **Utilities**: file-manager, task-scheduler, data-processor
- **System/CLI Tools**: sys-monitor, cli-helper
- **Web/Network**: api-client, web-server

## Packages

### Development Tools

#### 1. **build-tools**
Essential build tools for compiling and bundling projects.
- Versions: v1.0.0, v1.5.0, v2.0.0, v2.1.0
- Features: Compilation, bundling, minification, caching, plugin system
```bash
zeus install build-tools@2.1.0
```

#### 2. **code-formatter**
Advanced code formatter with support for multiple languages.
- Versions: v1.0.0, v2.0.0, v2.2.0
- Features: Multi-language support, LSP support, custom rules, IDE integration
```bash
zeus install code-formatter@2.2.0
```

#### 3. **test-runner**
Modern test runner with advanced testing capabilities.
- Versions: v1.0.0, v1.5.0, v2.0.0
- Features: Parallel execution, snapshot testing, code coverage, HTML reports
```bash
zeus install test-runner@2.0.0
```

### Utilities

#### 4. **file-manager**
File management utility with cloud integration.
- Versions: v1.0.0, v1.2.0, v1.5.0, v2.0.0
- Features: Batch operations, compression, encryption, cloud sync, version control
```bash
zeus install file-manager@2.0.0
```

#### 5. **task-scheduler**
Production-ready task scheduler for automated jobs.
- Versions: v0.9.0, v1.0.0, v1.1.0
- Features: Cron scheduling, error handling, distributed execution, load balancing
```bash
zeus install task-scheduler@1.1.0
```

#### 6. **data-processor**
Data processing with SQL queries and ML support.
- Versions: v1.0.0, v1.3.0, v2.0.0
- Features: Filtering, transformation, aggregation, SQL queries, ML integration, analytics
```bash
zeus install data-processor@2.0.0
```

### System/CLI Tools

#### 7. **sys-monitor**
Advanced system monitoring with predictive analytics.
- Versions: v1.0.0, v1.1.0, v2.0.0
- Features: CPU/memory/disk monitoring, process tracking, cloud integration, predictive analytics
```bash
zeus install sys-monitor@2.0.0
```

#### 8. **cli-helper**
Modern CLI utilities with theme and accessibility support.
- Versions: v1.0.0, v1.5.0, v2.0.0
- Features: Colored output, tables, spinners, interactive menus, input validation
```bash
zeus install cli-helper@2.0.0
```

### Web/Network

#### 9. **api-client**
Modern HTTP client with GraphQL and WebSocket support.
- Versions: v1.0.0, v1.5.0, v2.0.0, v2.1.0
- Features: Authentication, interceptors, retry logic, caching, GraphQL, WebSocket
```bash
zeus install api-client@2.1.0
```

#### 10. **web-server**
Modern web server framework with advanced features.
- Versions: v1.0.0, v1.2.0, v2.0.0
- Features: HTTP/HTTPS, WebSocket, middleware, compression, session management, clustering
```bash
zeus install web-server@2.0.0
```

## Directory Structure

```
packages/
├── build-tools/
│   ├── v1.0.0/
│   ├── v1.5.0/
│   ├── v2.0.0/
│   └── v2.1.0/
├── code-formatter/
├── test-runner/
├── file-manager/
├── task-scheduler/
├── data-processor/
├── sys-monitor/
├── cli-helper/
├── api-client/
└── web-server/
```

Each package version contains:
- `package.json` - Package metadata and configuration
- `README.md` - Documentation and usage instructions
- `index.js` - Main package implementation

## Installation

To install any package via ZEUS:

```bash
# Install latest version
zeus install <package-name>

# Install specific version
zeus install <package-name>@<version>

# List all available packages
zeus list

# List all versions of a package
zeus list <package-name>
```

## Package Statistics

- **Total Packages**: 10
- **Total Versions**: 33
- **Total Files**: 99 (package.json, README.md, index.js per version)

## Getting Started

1. Choose a package from the list above
2. Read the package README.md for features and usage
3. Install using `zeus install <package>@<version>`
4. Check the package's index.js or README for API documentation

## Support

For issues, bug reports, or feature requests, please visit the repository's issue tracker.

## License

All packages are licensed under the MIT License. See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Each package has proper documentation
- Code follows consistent style
- All package metadata is accurate
- Versions are properly maintained

---

Happy packaging! 🚀
