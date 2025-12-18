class CLI {
  constructor(options = {}) {
    this.name = options.name || 'cli';
    this.version = options.version || '1.0.0';
    this.commands = new Map();
  }

  command(name, description, handler) {
    this.commands.set(name, {
      name,
      description,
      handler: typeof handler === 'function' ? handler : () => {}
    });
  }

  parse(args) {
    const [cmd, ...rest] = args;

    if (cmd === '--help' || cmd === '-h' || !cmd) {
      this.printHelp();
      return;
    }

    if (cmd === '--version' || cmd === '-v') {
      console.log(this.version);
      return;
    }

    const command = this.commands.get(cmd);
    if (command) {
      command.handler(rest);
    } else {
      console.error(`Unknown command: ${cmd}`);
      this.printHelp();
    }
  }

  printHelp() {
    console.log(`${this.name} v${this.version}`);
    console.log('');
    console.log('Commands:');
    for (const [name, cmd] of this.commands) {
      console.log(`  ${name.padEnd(15)} ${cmd.description}`);
    }
  }
}

module.exports = CLI;
