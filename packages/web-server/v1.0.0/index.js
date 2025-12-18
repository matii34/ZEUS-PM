module.exports = {
  start: function(port) {
    console.log('Starting web server on port', port || 3000);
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
  }
};
