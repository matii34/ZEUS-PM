module.exports = {
  color: function(text, color) {
    const colors = { red: 31, green: 32, yellow: 33, blue: 34 };
    const code = colors[color] || 37;
    console.log('\x1b[' + code + 'm' + text + '\x1b[0m');
    return { status: 'printed', color: color };
  },
  
  table: function(data, format, theme) {
    console.log('Rendering table with', data.length, 'rows');
    if (format) console.log('Format:', format);
    if (theme) console.log('Theme:', theme);
    return { status: 'rendered', rows: data.length };
  },
  
  spinner: function(text) {
    console.log('Spinner:', text);
    return { status: 'spinning' };
  },
  
  progress: function(total) {
    console.log('Progress bar for', total, 'items');
    return { status: 'started', total: total };
  },
  
  prompt: function(message) {
    console.log('Prompt:', message);
    return { status: 'prompted' };
  },
  
  menu: function(options) {
    console.log('Displaying menu with', options.length, 'options');
    return { status: 'menu', options: options };
  },
  
  validate: function(input, rules) {
    console.log('Validating input against rules');
    return { status: 'valid', errors: 0 };
  },
  
  box: function(title, content) {
    console.log('╔═══════════════════╗');
    console.log('║', title.padEnd(17), '║');
    console.log('║', content.padEnd(17), '║');
    console.log('╚═══════════════════╝');
    return { status: 'rendered', type: 'box' };
  }
};
