module.exports = {
  get: function(url, options) {
    console.log('GET', url);
    if (options && options.auth) console.log('Auth:', options.auth);
    return { status: 200, data: {} };
  },
  
  post: function(url, data, options) {
    console.log('POST', url);
    if (options && options.auth) console.log('Auth:', options.auth);
    return { status: 201, data: data };
  },
  
  put: function(url, data, options) {
    console.log('PUT', url);
    if (options && options.auth) console.log('Auth:', options.auth);
    return { status: 200, data: data };
  },
  
  delete: function(url, options) {
    console.log('DELETE', url);
    if (options && options.auth) console.log('Auth:', options.auth);
    return { status: 204 };
  },
  
  request: function(method, url, options) {
    console.log(method, url);
    if (options && options.auth) console.log('Auth:', options.auth);
    return { status: 200, data: {} };
  },
  
  setInterceptor: function(type, handler) {
    console.log('Setting', type, 'interceptor');
    return { status: 'interceptor registered' };
  }
};
