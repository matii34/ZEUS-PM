# task-scheduler

Schedule and manage background tasks and cron jobs with a simple, intuitive API.

## Version
1.1.0

## Features
- Cron expression support
- Task queueing and execution
- Retry logic with exponential backoff
- Task persistence
- Error handling and logging

## Installation
```bash
zeus install task-scheduler
```

## Usage
```javascript
const Scheduler = require('task-scheduler');

const scheduler = new Scheduler();
scheduler.schedule('0 * * * *', () => {
  console.log('Runs every hour');
});

scheduler.start();
```

## Cron Patterns
- `* * * * *` - Every minute
- `0 * * * *` - Every hour
- `0 0 * * *` - Daily at midnight
- `0 0 * * 0` - Weekly on Sunday

## License
MIT
