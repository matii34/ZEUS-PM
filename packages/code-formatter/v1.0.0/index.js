module.exports = {
  format: function(options) {
    console.log('Formatting', options.file || options.dir);
    console.log('Language:', options.language || 'javascript');
    return { status: 'formatted', lines: 1000 };
  },
  
  check: function(options) {
    console.log('Checking code style in', options.file);
    return { status: 'ok', violations: 0 };
  }
};
