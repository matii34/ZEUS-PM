# Task Scheduler v0.9.0

Task scheduler for running jobs on schedule using cron expressions.

## Features
- Schedule tasks with cron expressions
- Run tasks at specified intervals
- Task logging
- Error handling

## Usage

```bash
task-scheduler schedule --task backup --cron "0 2 * * *"
task-scheduler run --task daily-report
task-scheduler list
```

## Installation

Install via ZEUS package manager:
```bash
zeus install task-scheduler@0.9.0
```

## License

MIT
