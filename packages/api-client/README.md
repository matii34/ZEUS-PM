# api-client

REST API client with advanced features like caching, retry logic, and interceptors.

## Version
2.1.0

## Features
- HTTP/HTTPS requests
- Automatic retries with exponential backoff
- Response caching
- Request/response interceptors
- Built-in timeout handling
- JSON serialization
- Custom headers support

## Installation
```bash
zeus install api-client
```

## Usage
```javascript
const APIClient = require('api-client');

const client = new APIClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  retries: 3
});

const data = await client.get('/users/123');
const response = await client.post('/users', { name: 'John' });
```

## Configuration
```javascript
const client = new APIClient({
  baseURL: 'https://api.example.com',
  headers: { 'Authorization': 'Bearer token' },
  timeout: 5000,
  retries: 3,
  cache: true
});
```

## License
MIT
