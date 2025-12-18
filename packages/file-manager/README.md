# file-manager

Robust file system operations and utilities for cross-platform file handling.

## Version
2.0.0

## Features
- Async file operations (copy, move, delete, read, write)
- Recursive directory operations
- Glob pattern support
- File watching capabilities
- Permission handling

## Installation
```bash
zeus install file-manager
```

## Usage
```javascript
const FileManager = require('file-manager');

const fm = new FileManager();
await fm.copy('src/', 'dist/');
await fm.delete('temp/');
fm.watch('src/', callback);
```

## API
- `copy(src, dest, options)`
- `move(src, dest)`
- `delete(path)`
- `read(path)`
- `write(path, content)`
- `watch(path, callback)`

## License
MIT
