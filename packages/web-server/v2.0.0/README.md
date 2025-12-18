# Web Server v2.0.0

Modern web server framework with advanced features.

## Features
- HTTP/HTTPS server
- WebSocket support
- Route handling
- Middleware support
- JSON request/response
- Error handling
- Static file serving
- SSL/TLS support
- CORS support
- Compression
- Session management

## Usage

```bash
web-server start --port 3000
web-server start --port 3000 --ssl
web-server create-app --name myapp
web-server generate --route GET /users
web-server cluster --workers 4
```

## Installation

Install via ZEUS package manager:
```bash
zeus install web-server@2.0.0
```

## License

MIT
