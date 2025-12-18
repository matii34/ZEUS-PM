module.exports = {
  schedule: function(task, cron) {
    console.log('Scheduling task:', task, 'with cron:', cron);
    return { status: 'scheduled', nextRun: 'tomorrow 02:00' };
  },
  
  run: function(task) {
    console.log('Running task:', task);
    return { status: 'running', duration: '2.3s' };
  },
  
  list: function() {
    return { 
      status: 'ok',
      tasks: ['backup', 'daily-report', 'health-check'],
      count: 3
    };
  }
};
