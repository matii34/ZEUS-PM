# File Manager v1.0.0

File management utility for reading, writing, and organizing files.

## Features
- Read files
- Write files
- Copy files
- Delete files
- List directories

## Usage

```bash
file-manager read --path data.json
file-manager write --path output.txt --content "Hello"
file-manager copy --source src.txt --dest backup.txt
file-manager delete --path temp.txt
file-manager list --dir ./data
```

## Installation

Install via ZEUS package manager:
```bash
zeus install file-manager@1.0.0
```

## License

MIT
