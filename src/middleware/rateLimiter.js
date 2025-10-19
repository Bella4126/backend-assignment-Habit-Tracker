// simple in-memory rate limiter - 100 requests per hour per user
const requestCounts = new Map();

const rateLimiter = (req, res, next) => {
  const userId = req.user?.userId;

  if (!userId) {
    return next();
  }

  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 hour
  const maxRequests = 100;

  // user ka data nikalo ya naya banao
  if (!requestCounts.has(userId)) {
    requestCounts.set(userId, { count: 1, startTime: now });
    return next();
  }

  const userData = requestCounts.get(userId);

  // check karo ki window expire ho gaya hai
  if (now - userData.startTime > windowMs) {
    requestCounts.set(userId, { count: 1, startTime: now });
    return next();
  }

  // request count badha do
  userData.count++;

  // check karo limit exceed to nahi ho gayi
  if (userData.count > maxRequests) {
    return res.status(429).json({
      error: 'Too many requests. Please try again later.'
    });
  }

  next();
};

module.exports = rateLimiter;
