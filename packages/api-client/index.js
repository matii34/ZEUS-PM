class APIClient {
  constructor(options = {}) {
    this.baseURL = options.baseURL || '';
    this.timeout = options.timeout || 5000;
    this.retries = options.retries || 0;
    this.headers = options.headers || {};
    this.cache = new Map();
  }

  async get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' });
  }

  async post(path, data, options = {}) {
    return this.request(path, { ...options, method: 'POST', body: data });
  }

  async put(path, data, options = {}) {
    return this.request(path, { ...options, method: 'PUT', body: data });
  }

  async delete(path, options = {}) {
    return this.request(path, { ...options, method: 'DELETE' });
  }

  async request(path, options = {}) {
    const url = this.baseURL + path;
    const cacheKey = `${options.method}:${url}`;

    if (options.method === 'GET' && this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    let lastError;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      try {
        const response = await this.makeRequest(url, options);
        if (options.method === 'GET') {
          this.cache.set(cacheKey, response);
        }
        return response;
      } catch (error) {
        lastError = error;
        if (attempt < this.retries) {
          await new Promise(resolve =>
            setTimeout(resolve, Math.pow(2, attempt) * 100)
          );
        }
      }
    }

    throw lastError;
  }

  async makeRequest(url, options) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ status: 200, data: {} });
      }, Math.random() * 100);
    });
  }

  clearCache() {
    this.cache.clear();
  }
}

module.exports = APIClient;
