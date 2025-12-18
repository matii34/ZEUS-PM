# sys-monitor

System monitoring and performance analysis tool for tracking CPU, memory, disk, and network metrics.

## Version
2.0.0

## Features
- Real-time CPU and memory monitoring
- Disk usage tracking
- Network performance analysis
- Process monitoring
- Alert thresholds and notifications
- Historical data storage

## Installation
```bash
zeus install sys-monitor
```

## Usage
```bash
sys-monitor start
sys-monitor status
sys-monitor report
```

## Configuration
Create a `monitor.config.js` file:
```javascript
module.exports = {
  interval: 5000,
  metrics: ['cpu', 'memory', 'disk', 'network'],
  alerts: {
    cpu: 80,
    memory: 85,
    disk: 90
  }
};
```

## License
MIT
