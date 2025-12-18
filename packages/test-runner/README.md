# test-runner

Fast and flexible test runner for JavaScript projects with support for unit, integration, and e2e testing.

## Version
2.0.0

## Features
- Parallel test execution for speed
- Watch mode with smart re-runs
- Code coverage reporting
- Snapshot testing
- Multiple assertion libraries support

## Installation
```bash
zeus install test-runner
```

## Usage
```bash
test-runner
test-runner --watch
test-runner --coverage
```

## Configuration
Create a `test.config.js` file:
```javascript
module.exports = {
  testMatch: ['**/*.test.js'],
  coverage: true,
  reporters: ['default', 'json']
};
```

## License
MIT
