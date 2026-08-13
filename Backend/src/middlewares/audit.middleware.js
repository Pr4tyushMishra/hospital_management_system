import AuditLog from '../models/AuditLog.js';
import logger from '../utils/logger.js';

/**
 * Log sensitive administrative operations
 * @param {string} action
 * @param {string} module
 */
export const auditAction = (action, module) => async (req, res, next) => {
  // Capture response finish event so we record after operation succeeds
  res.on('finish', async () => {
    // Only record successful mutations (2xx) or sensitive attempts
    if (res.statusCode >= 200 && res.statusCode < 300) {
      try {
        const actorId = req.user?.id || null;
        const actorName = req.user?.name || 'Anonymous/Public';
        const actorRole = req.user?.role || 'public';
        const targetId = req.params?.id || req.body?.id || null;
        const ip = req.ip || req.connection?.remoteAddress || '127.0.0.1';
        const userAgent = req.headers['user-agent'] || '';

        // Safe metadata without passwords
        const safeBody = { ...req.body };
        delete safeBody.password;
        delete safeBody.passwordHash;
        delete safeBody.currentPassword;
        delete safeBody.newPassword;

        await AuditLog.create({
          actorId,
          actorName,
          actorRole,
          action,
          module,
          targetId,
          ip,
          userAgent,
          metadata: {
            method: req.method,
            path: req.originalUrl,
            params: req.params,
            body: Object.keys(safeBody).length > 0 ? safeBody : undefined,
          },
        });
      } catch (err) {
        // Defensive: audit logging failure should NEVER crash the client request
        logger.error('[AuditLog] Failed to record audit entry:', err.message);
      }
    }
  });

  next();
};

export default auditAction;
