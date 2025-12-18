# Task Scheduler v1.1.0

Production-ready task scheduler with distributed execution support.

## Features
- Schedule tasks with cron expressions
- Run tasks at specified intervals
- Task logging
- Error handling and retry logic
- Task persistence
- Status monitoring
- Distributed task execution
- Load balancing

## Usage

```bash
task-scheduler schedule --task backup --cron "0 2 * * *"
task-scheduler run --task daily-report
task-scheduler list
task-scheduler status --task backup
task-scheduler distribute --task heavy-task --workers 4
```

## Installation

Install via ZEUS package manager:
```bash
zeus install task-scheduler@1.1.0
```

## License

MIT
