export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `La ruta ${req.method} ${req.originalUrl} no existe`,
  });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.error || 'Error',
      message: err.message,
    });
  }

  res.status(500).json({
    error: 'Error interno del servidor',
    message: 'Ocurrió un error inesperado. Por favor, intente nuevamente.',
  });
};
