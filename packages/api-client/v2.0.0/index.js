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
  
  put: function(url, data, options) {
    console.log('PUT', url);
    return { status: 200, data: data };
  },
  
  delete: function(url, options) {
    console.log('DELETE', url);
    return { status: 204 };
  },
  
  patch: function(url, data, options) {
    console.log('PATCH', url);
    return { status: 200, data: data };
  },
  
  request: function(method, url, options) {
    console.log(method, url);
    return { status: 200, data: {} };
  },
  
  download: function(url, output) {
    console.log('Downloading from', url, 'to', output);
    return { status: 'downloaded', file: output };
  },
  
  setInterceptor: function(type, handler) {
    console.log('Setting', type, 'interceptor');
    return { status: 'interceptor registered' };
  }
};
