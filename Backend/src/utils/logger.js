import env from '../config/env.js';

class Logger {
  info(message, meta = '') {
    console.log(`[INFO] [${new Date().toISOString()}] ${message}`, meta);
  }

  warn(message, meta = '') {
    console.warn(`[WARN] [${new Date().toISOString()}] ${message}`, meta);
  }

  error(message, error = '') {
    console.error(`[ERROR] [${new Date().toISOString()}] ${message}`, error);
  }

  debug(message, meta = '') {
    if (env.isDevelopment) {
      console.debug(`[DEBUG] [${new Date().toISOString()}] ${message}`, meta);
    }
  }
}

export const logger = new Logger();
export default logger;
