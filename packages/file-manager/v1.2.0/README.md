# File Manager v1.2.0

File management utility with batch operations and file filtering.

## Features
- Read files
- Write files
- Copy files
- Delete files
- List directories
- Batch file operations
- File filtering by pattern
- File compression support

## Usage

```bash
file-manager read --path data.json
file-manager write --path output.txt --content "Hello"
file-manager copy --source src.txt --dest backup.txt
file-manager delete --path temp.txt --batch
file-manager list --dir ./data --filter "*.json"
file-manager compress --files data/*.json --output archive.zip
```

## Installation

Install via ZEUS package manager:
```bash
zeus install file-manager@1.2.0
```

## License

MIT
