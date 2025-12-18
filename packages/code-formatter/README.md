# code-formatter

Opinionated code formatter for maintaining consistent style across your codebase with minimal configuration.

## Version
2.2.0

## Features
- Automatic code formatting for JavaScript, TypeScript, JSON, and more
- Configurable formatting rules
- Batch file processing
- Integration with CI/CD pipelines
- Pre-commit hook support

## Installation
```bash
zeus install code-formatter
```

## Usage
```bash
code-formatter format src/
code-formatter check src/
```

## Configuration
Create a `.formatterrc` file in your project root:
```json
{
  "indent": 2,
  "semi": true,
  "quotes": "single"
}
```

## License
MIT
