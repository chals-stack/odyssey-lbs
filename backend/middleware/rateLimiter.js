/* ============================================ */
/* DOSSIER: backend/middleware/rateLimiter.js    */
/* ============================================ */

// Simple rate limiter en mémoire
const rateLimit = {};

exports.rateLimiter = (maxRequests = 100, windowMs = 15 * 60 * 1000) => {
  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();

    if (!rateLimit[ip]) {
      rateLimit[ip] = {
        count: 1,
        resetTime: now + windowMs
      };
      return next();
    }

    if (now > rateLimit[ip].resetTime) {
      rateLimit[ip] = {
        count: 1,
        resetTime: now + windowMs
      };
      return next();
    }

    rateLimit[ip].count++;

    if (rateLimit[ip].count > maxRequests) {
      return res.status(429).json({
        error: 'Trop de requêtes, veuillez réessayer plus tard'
      });
    }

    next();
  };
};