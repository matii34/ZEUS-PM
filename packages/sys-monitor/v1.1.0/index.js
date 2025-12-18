module.exports = {
  status: function() {
    console.log('System Status:');
    return { 
      cpu: '45%',
      memory: '62%',
      disk: '78%',
      uptime: '42 days',
      processes: 145
    };
  },
  
  cpu: function() {
    console.log('CPU Usage: 45%');
    return { usage: 45, cores: 8 };
  },
  
  memory: function() {
    console.log('Memory Usage: 62%');
    return { used: '8GB', total: '16GB', percentage: 62 };
  },
  
  disk: function() {
    console.log('Disk Usage: 78%');
    return { used: '390GB', total: '500GB', percentage: 78 };
  },
  
  processes: function(limit) {
    console.log('Top', limit, 'processes');
    return { count: limit, processes: [] };
  },
  
  watch: function(interval) {
    console.log('Watching system metrics every', interval, 'seconds');
    return { status: 'watching' };
  },
  
  setAlert: function(cpuThreshold, memoryThreshold) {
    console.log('Setting alerts - CPU:', cpuThreshold + '%', 'Memory:', memoryThreshold + '%');
    return { status: 'alerts configured' };
  }
};
