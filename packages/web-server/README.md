# web-server

Lightweight web server with middleware support and flexible routing.

## Version
2.0.0

## Features
- Static file serving
- Route handling (GET, POST, PUT, DELETE)
- Middleware support
- Request logging
- CORS support
- Compression
- Error handling

## Installation
```bash
zeus install web-server
```

## Usage
```javascript
const WebServer = require('web-server');

const server = new WebServer({
  port: 3000,
  static: './public'
});

server.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

server.post('/api/users', (req, res) => {
  res.json({ success: true });
});

server.start();
```

## Configuration
```javascript
const server = new WebServer({
  port: 3000,
  host: 'localhost',
  static: './public',
  cors: true,
  compression: true
});
```

## License
MIT
