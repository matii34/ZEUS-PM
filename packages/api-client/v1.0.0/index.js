module.exports = {
  get: function(url, headers) {
    console.log('GET', url);
    return { status: 200, data: {} };
  },
  
  post: function(url, data, headers) {
    console.log('POST', url);
    return { status: 201, data: data };
  },
  
  put: function(url, data, headers) {
    console.log('PUT', url);
    return { status: 200, data: data };
  },
  
  delete: function(url, headers) {
    console.log('DELETE', url);
    return { status: 204 };
  },
  
  request: function(method, url, options) {
    console.log(method, url);
    return { status: 200, data: {} };
  }
};
