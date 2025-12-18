# Task Scheduler v1.0.0

Production-ready task scheduler for running jobs on schedule using cron expressions.

## Features
- Schedule tasks with cron expressions
- Run tasks at specified intervals
- Task logging
- Error handling and retry logic
- Task persistence
- Status monitoring

## Usage

```bash
task-scheduler schedule --task backup --cron "0 2 * * *"
task-scheduler run --task daily-report
task-scheduler list
task-scheduler status --task backup
```

## Installation

Install via ZEUS package manager:
```bash
zeus install task-scheduler@1.0.0
```

## License

MIT
