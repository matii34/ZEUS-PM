module.exports = {
  get: function(url, options) {
    console.log('GET', url);
    const opts = [];
    if (options) {
      if (options.auth) opts.push('auth: ' + options.auth);
      if (options.cache) opts.push('caching');
      if (options.timeout) opts.push('timeout: ' + options.timeout);
    }
    if (opts.length) console.log('Options:', opts.join(', '));
    return { status: 200, data: {} };
  },
  
  post: function(url, data, options) {
    console.log('POST', url);
    const opts = [];
    if (options) {
      if (options.auth) opts.push('auth: ' + options.auth);
      if (options.retry) opts.push('retry: ' + options.retry);
    }
    if (opts.length) console.log('Options:', opts.join(', '));
    return { status: 201, data: data };
  },
  
  graphql: function(url, query, variables) {
    console.log('GraphQL query to', url);
    return { status: 200, data: { data: {} } };
  },
  
  download: function(url, output) {
    console.log('Downloading from', url, 'to', output);
    return { status: 'downloaded', file: output };
  },
  
  websocket: function(url) {
    console.log('Connecting to WebSocket:', url);
    return { status: 'connected', url: url };
  },
  
  setInterceptor: function(type, handler) {
    console.log('Setting', type, 'interceptor');
    return { status: 'interceptor registered' };
  }
};
