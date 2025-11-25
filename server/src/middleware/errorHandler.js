export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  
  if (err.message.includes('API error: 404')) statusCode = 404;
  else if (err.message.includes('API error: 429')) statusCode = 429;
  else if (err.message.includes('API error: 403')) statusCode = 403;
  
  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal server error',
  });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.path} not found`,
  });
};
