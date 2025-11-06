// Middleware simple para validar sesión (sin JWT)
export const authenticateUser = (req, res, next) => {
  const userId = req.headers['user-id'];

  if (!userId) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  req.userId = userId;
  next();
};
