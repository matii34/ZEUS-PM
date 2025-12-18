# API Client v2.1.0

Modern HTTP client with GraphQL support and comprehensive features.

## Features
- GET, POST, PUT, DELETE, PATCH requests
- GraphQL queries and mutations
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
- WebSocket support

## Usage

```bash
api-client get --url "https://api.example.com/users" --auth bearer:token123 --cache
api-client post --url "https://api.example.com/users" --data '{"name":"John"}' --retry 3
api-client graphql --url "https://api.example.com/graphql" --query "query { users { id name } }"
api-client download --url "https://example.com/file.zip" --output file.zip
api-client ws --url "wss://example.com/socket" --connect
```

## Installation

Install via ZEUS package manager:
```bash
zeus install api-client@2.1.0
```

## License

MIT
