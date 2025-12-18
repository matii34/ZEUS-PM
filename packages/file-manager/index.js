const fs = require('fs').promises;
const path = require('path');

class FileManager {
  async copy(src, dest, options = {}) {
    const stats = await fs.stat(src);
    if (stats.isDirectory()) {
      await fs.mkdir(dest, { recursive: true });
      const files = await fs.readdir(src);
      for (const file of files) {
        await this.copy(path.join(src, file), path.join(dest, file), options);
      }
    } else {
      await fs.copyFile(src, dest);
    }
  }

  async delete(filePath) {
    const stats = await fs.stat(filePath);
    if (stats.isDirectory()) {
      const files = await fs.readdir(filePath);
      for (const file of files) {
        await this.delete(path.join(filePath, file));
      }
      await fs.rmdir(filePath);
    } else {
      await fs.unlink(filePath);
    }
  }

  async read(filePath) {
    return await fs.readFile(filePath, 'utf-8');
  }

  async write(filePath, content) {
    const dir = path.dirname(filePath);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(filePath, content, 'utf-8');
  }

  watch(dirPath, callback) {
    fs.watch(dirPath, { recursive: true }, callback);
  }
}

module.exports = FileManager;
