# API Client v1.0.0

HTTP client for making API requests with simple interface.

## Features
- GET, POST, PUT, DELETE requests
- JSON response handling
- Custom headers
- Query parameters
- Error handling

## Usage

```bash
api-client get --url "https://api.example.com/users"
api-client post --url "https://api.example.com/users" --data '{"name":"John"}'
api-client put --url "https://api.example.com/users/1" --data '{"name":"Jane"}'
api-client delete --url "https://api.example.com/users/1"
```

## Installation

Install via ZEUS package manager:
```bash
zeus install api-client@1.0.0
```

## License

MIT
