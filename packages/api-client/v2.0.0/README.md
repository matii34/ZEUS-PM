# API Client v2.0.0

Modern HTTP client with caching, retry logic, and advanced features.

## Features
- GET, POST, PUT, DELETE, PATCH requests
- JSON response handling
- Custom headers
- Query parameters
- Error handling
- Authentication (Basic, Bearer, API Key)
- Request/Response interceptors
- Timeout handling
- Retry logic
- Request/Response caching
- Streaming support
- Request pooling

## Usage

```bash
api-client get --url "https://api.example.com/users" --auth bearer:token123 --cache
api-client post --url "https://api.example.com/users" --data '{"name":"John"}' --retry 3
api-client put --url "https://api.example.com/users/1" --data '{"name":"Jane"}'
api-client delete --url "https://api.example.com/users/1" --timeout 30
api-client download --url "https://example.com/file.zip" --output file.zip
```

## Installation

Install via ZEUS package manager:
```bash
zeus install api-client@2.0.0
```

## License

MIT
