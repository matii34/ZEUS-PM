module.exports = {
  interval: 5000,
  enabled: true,
  metrics: ['cpu', 'memory', 'disk', 'network'],
  storage: 'memory',
  alerts: {
    cpu: {
      threshold: 80,
      enabled: true
    },
    memory: {
      threshold: 85,
      enabled: true
    },
    disk: {
      threshold: 90,
      enabled: true
    }
  }
};
