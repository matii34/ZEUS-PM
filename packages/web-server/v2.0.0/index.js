module.exports = {
  start: function(port, options) {
    console.log('Starting web server on port', port || 3000);
    const opts = [];
    if (options) {
      if (options.ssl) opts.push('SSL');
      if (options.compression) opts.push('compression');
      if (options.cluster) opts.push('cluster mode');
    }
    if (opts.length) console.log('Enabled:', opts.join(', '));
    return { status: 'running', port: port || 3000 };
  },
  route: function(method, path, handler) {
    console.log('Registering route:', method, path);
    return { status: 'registered' };
  },
  use: function(middleware) {
    console.log('Adding middleware');
    return { status: 'added' };
  },
  listen: function(port, callback) {
    console.log('Listening on port', port);
    return { status: 'listening', port: port };
  },
  serve: function(path) {
    console.log('Serving static files from', path);
    return { status: 'serving' };
  },
  websocket: function(path, handler) {
    console.log('Registering WebSocket endpoint:', path);
    return { status: 'registered' };
  }
};
