# API Client v1.5.0

HTTP client with authentication and request/response interceptors.

## Features
- GET, POST, PUT, DELETE requests
- JSON response handling
- Custom headers
- Query parameters
- Error handling
- Authentication (Basic, Bearer, API Key)
- Request/Response interceptors
- Timeout handling

## Usage

```bash
api-client get --url "https://api.example.com/users" --auth bearer:token123
api-client post --url "https://api.example.com/users" --data '{"name":"John"}' --auth basic:user:pass
api-client put --url "https://api.example.com/users/1" --data '{"name":"Jane"}'
api-client delete --url "https://api.example.com/users/1" --timeout 30
```

## Installation

Install via ZEUS package manager:
```bash
zeus install api-client@1.5.0
```

## License

MIT
