# cli-helper

Utilities for building powerful command-line interfaces with minimal boilerplate.

## Version
2.0.0

## Features
- Argument and flag parsing
- Help text generation
- Command routing
- Interactive prompts
- Progress indicators
- Color output support

## Installation
```bash
zeus install cli-helper
```

## Usage
```javascript
const CLI = require('cli-helper');

const cli = new CLI({
  name: 'myapp',
  version: '1.0.0'
});

cli.command('build', 'Build the project', (args) => {
  console.log('Building...');
});

cli.parse(process.argv.slice(2));
```

## Command Definition
```javascript
cli.command('serve', 'Start dev server', {
  port: { type: 'number', default: 3000 },
  open: { type: 'boolean', default: false }
});
```

## License
MIT
