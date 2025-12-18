# Data Processor v1.3.0

Enhanced data processing with SQL-like queries and batch operations.

## Features
- Filter data
- Transform data
- Aggregate data
- Sort data
- Validate data schema
- SQL-like query support
- Batch processing
- Performance improvements

## Usage

```bash
data-processor filter --input data.json --condition "age > 18"
data-processor transform --input data.json --type uppercase
data-processor aggregate --input data.json --field sales
data-processor validate --input data.json --schema schema.json
data-processor query --input data.json --sql "SELECT * FROM data WHERE age > 18"
data-processor batch --input large-file.json --chunk 1000
```

## Installation

Install via ZEUS package manager:
```bash
zeus install data-processor@1.3.0
```

## License

MIT
