module.exports = {
  read: function(path) {
    console.log('Reading file:', path);
    return { status: 'ok', size: '1.2KB' };
  },
  
  write: function(path, content) {
    console.log('Writing to file:', path);
    return { status: 'written', bytes: content.length };
  },
  
  copy: function(source, dest) {
    console.log('Copying', source, 'to', dest);
    return { status: 'copied' };
  },
  
  delete: function(path) {
    console.log('Deleting:', path);
    return { status: 'deleted' };
  },
  
  list: function(dir) {
    console.log('Listing directory:', dir);
    return { status: 'ok', count: 12 };
  }
};
