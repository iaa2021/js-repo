export function notFoundHandler(req, res) {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Route ${req.originalUrl} does not exist.`,
    success: false
  });
}
export function errorHandler(err, req, res, next) {
  console.error(err.stack || err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(err.status || 500).json({
    error: err.name || 'InternalServerError',
    success: false,
    message: process.env.NODE_ENV === 'production' 
    ? 'An unexpected error occurred.' : err.message
  });
}