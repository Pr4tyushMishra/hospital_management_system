import app from './app.js';
import env from './config/env.js';
import db from './config/db.js';
import logger from './utils/logger.js';

const startServer = async () => {
  try {
    // 1. Connect to Database
    await db.connect();

    // 2. Start HTTP Server with port collision fallback
    let currentPort = env.PORT;
    const startListening = (portToTry) => {
      const serverInstance = app
        .listen(portToTry, () => {
          logger.info(`CarePulse HMS Server running in ${env.NODE_ENV} mode on port ${portToTry}`);
          logger.info(`Health check endpoint: http://localhost:${portToTry}/api/health`);
        })
        .on('error', (err) => {
          if (err.code === 'EADDRINUSE') {
            logger.warn(`Port ${portToTry} is already in use (e.g. macOS AirPlay Receiver). Retrying on port ${portToTry + 1}...`);
            startListening(portToTry + 1);
          } else {
            logger.error('Server listen error:', err);
          }
        });

      return serverInstance;
    };

    const server = startListening(currentPort);

    // 3. Graceful shutdown handler
    const shutdown = async (signal) => {
      logger.info(`Received ${signal}. Gracefully shutting down HTTP server...`);
      server.close(async () => {
        logger.info('HTTP server closed.');
        await db.disconnect();
        process.exit(0);
      });

      // Force close after 10s if hung
      setTimeout(() => {
        logger.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    process.on('unhandledRejection', (err) => {
      logger.error('Unhandled Promise Rejection:', err);
    });

    process.on('uncaughtException', (err) => {
      logger.error('Uncaught Exception thrown:', err);
      process.exit(1);
    });
  } catch (error) {
    logger.error('Fatal Server Startup Error:', error);
    process.exit(1);
  }
};

startServer();
