module.exports = {
  compile: function(options) {
    console.log('Compiling project from', options.source, 'to', options.output);
    return { status: 'compiled', files: [] };
  },
  
  bundle: function(options) {
    console.log('Bundling entry point:', options.entry);
    return { status: 'bundled', size: '1.2MB' };
  }
};
