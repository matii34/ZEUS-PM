# ZEUS-PM Repository

A collection of popular, modern packages managed by ZEUS Package Manager.

## Available Packages

All packages are stored in the `packages/` directory with only their latest versions.

### Package List

1. **build-tools** (v2.1.0)
   - Comprehensive build tools for modern projects
   - Multi-format compilation and optimization

2. **code-formatter** (v2.2.0)
   - Opinionated code formatter for consistent style
   - Configurable formatting rules

3. **test-runner** (v2.0.0)
   - Fast and flexible test runner
   - Parallel execution and coverage reporting

4. **file-manager** (v2.0.0)
   - Robust file system operations
   - Async utilities for cross-platform handling

5. **task-scheduler** (v1.1.0)
   - Schedule and manage background tasks
   - Cron job support

6. **data-processor** (v2.0.0)
   - Data transformation and processing utilities
   - CSV, JSON, and XML support

7. **sys-monitor** (v2.0.0)
   - System monitoring and performance analysis
   - CPU, memory, disk, and network tracking

8. **cli-helper** (v2.0.0)
   - Utilities for building command-line interfaces
   - Argument parsing and interactive prompts

9. **api-client** (v2.1.0)
   - REST API client with advanced features
   - Caching, retry logic, and interceptors

10. **web-server** (v2.0.0)
    - Lightweight web server with middleware support
    - Flexible routing and static file serving

11. **git** (v2.42.0)
    - Git version control system - latest stable release
    - Complete version control functionality

## Usage

### Install a package
```bash
zeus install package-name
```

### List all packages
```bash
zeus list
```

### Get package information
```bash
zeus info package-name
```

## Package Structure

Each package follows this structure:

```
packages/
└── package-name/
    ├── package.json       (package metadata and version)
    ├── README.md          (package documentation)
    ├── index.js           (main entry point, if applicable)
    └── config files       (sample/configuration files)
```

**Note:** All packages contain only the latest version - there are no version subfolders.

## Installation from Repository

To use packages from this repository:

```bash
zeus install git build-tools code-formatter
```

Each `zeus install` command will always fetch the latest version from the repository.

## License

- Most packages are licensed under MIT
- Git is licensed under GPL-2.0
- See individual package README.md files for specific license information

## Contributing

When adding new packages:
1. Create a new folder under `packages/` with the package name
2. Include `package.json` with version info and metadata
3. Include `README.md` with description and usage
4. Add sample/configuration files as needed
5. Keep only the latest version - no version subfolders
