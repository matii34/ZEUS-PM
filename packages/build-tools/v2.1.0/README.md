# Build Tools v2.1.0

Advanced build tools with plugin system for extensible builds.

## Features
- Project compilation support
- Asset bundling
- Dependency resolution
- Build optimization
- CSS/JS minification
- Source map generation
- Build caching
- Parallel compilation
- Incremental builds
- Plugin system

## Usage

```bash
build-tools compile --source src/ --output dist/ --minify --cache
build-tools bundle --entry main.js --minify --parallel
build-tools plugin --install custom-optimizer
```

## Installation

Install via ZEUS package manager:
```bash
zeus install build-tools@2.1.0
```

## License

MIT
