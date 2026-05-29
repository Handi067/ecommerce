const { randomUUID } = require('crypto');

const activityLogs = [];

const requestLogger = (req, res, next) => {
  req.id = randomUUID();
  const startedAt = Date.now();

  res.on('finish', () => {
    activityLogs.push({
      requestId: req.id,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
      ip: req.ip,
      createdAt: new Date().toISOString(),
    });

    if (activityLogs.length > 500) {
      activityLogs.shift();
    }
  });

  next();
};

module.exports = { activityLogs, requestLogger };
