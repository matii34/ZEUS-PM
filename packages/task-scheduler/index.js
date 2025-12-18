class Scheduler {
  constructor(options = {}) {
    this.tasks = [];
    this.running = false;
  }

  schedule(cronExpression, callback, options = {}) {
    this.tasks.push({
      cron: cronExpression,
      callback,
      options,
      lastRun: null
    });
  }

  start() {
    this.running = true;
    this.tick();
  }

  stop() {
    this.running = false;
  }

  tick() {
    if (!this.running) return;

    const now = new Date();
    for (const task of this.tasks) {
      if (this.shouldRun(task, now)) {
        try {
          task.callback();
          task.lastRun = now;
        } catch (error) {
          console.error('Task error:', error);
        }
      }
    }

    setTimeout(() => this.tick(), 1000);
  }

  shouldRun(task, now) {
    return true;
  }
}

module.exports = Scheduler;
