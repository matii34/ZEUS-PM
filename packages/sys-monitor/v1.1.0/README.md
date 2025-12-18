# System Monitor v1.1.0

Enhanced system monitoring with process tracking and alerting.

## Features
- Monitor CPU usage
- Monitor memory usage
- Monitor disk usage
- Process tracking
- Alert thresholds
- Email notifications
- Dashboard view

## Usage

```bash
sys-monitor status
sys-monitor cpu
sys-monitor memory
sys-monitor disk
sys-monitor processes --top 10
sys-monitor watch --interval 5
sys-monitor alert --cpu 80 --memory 85
```

## Installation

Install via ZEUS package manager:
```bash
zeus install sys-monitor@1.1.0
```

## License

MIT
