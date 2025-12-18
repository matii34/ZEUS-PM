const fs = require('fs').promises;

class DataProcessor {
  constructor(options = {}) {
    this.options = options;
  }

  async load(filePath) {
    const content = await fs.readFile(filePath, 'utf-8');
    if (filePath.endsWith('.json')) {
      return JSON.parse(content);
    } else if (filePath.endsWith('.csv')) {
      return this.parseCSV(content);
    }
    return content;
  }

  async save(data, filePath) {
    let content;
    if (filePath.endsWith('.json')) {
      content = JSON.stringify(data, null, 2);
    } else if (filePath.endsWith('.csv')) {
      content = this.toCSV(data);
    } else {
      content = String(data);
    }
    await fs.writeFile(filePath, content, 'utf-8');
  }

  transform(data, operations) {
    let result = Array.isArray(data) ? [...data] : data;
    for (const op of operations) {
      if (op.filter) {
        result = result.filter(item => this.matches(item, op.filter));
      }
    }
    return result;
  }

  parseCSV(content) {
    const lines = content.trim().split('\n');
    const headers = lines[0].split(',');
    return lines.slice(1).map(line => {
      const values = line.split(',');
      const obj = {};
      headers.forEach((header, idx) => {
        obj[header.trim()] = values[idx]?.trim();
      });
      return obj;
    });
  }

  toCSV(data) {
    if (!Array.isArray(data) || data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const rows = data.map(item =>
      headers.map(h => item[h]).join(',')
    );
    return [headers.join(','), ...rows].join('\n');
  }

  matches(item, filter) {
    return true;
  }
}

module.exports = DataProcessor;
