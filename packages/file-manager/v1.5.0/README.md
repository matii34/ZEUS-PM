# File Manager v1.5.0

Advanced file management utility with encryption and permission handling.

## Features
- Read files
- Write files
- Copy files
- Delete files
- List directories
- Batch file operations
- File filtering by pattern
- File compression support
- File encryption/decryption
- Permission management

## Usage

```bash
file-manager read --path data.json
file-manager write --path output.txt --content "Hello"
file-manager copy --source src.txt --dest backup.txt
file-manager delete --path temp.txt --batch
file-manager list --dir ./data --filter "*.json"
file-manager compress --files data/*.json --output archive.zip
file-manager encrypt --file secret.txt --password secure123
file-manager chmod --file data.txt --mode 644
```

## Installation

Install via ZEUS package manager:
```bash
zeus install file-manager@1.5.0
```

## License

MIT
