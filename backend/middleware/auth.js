/* ============================================ */
/* DOSSIER: backend/middleware/auth.js           */
/* ============================================ */

// Middleware simple pour l'authentification (à améliorer selon vos besoins)
exports.authenticate = (req, res, next) => {
  // Ici vous pouvez ajouter votre logique d'authentification
  // Par exemple, vérifier un token JWT dans les headers
  
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    // Mode développement : on laisse passer
    return next();
  }
  
  // Exemple basique (à adapter)
  // if (authHeader === 'Bearer mon-token-secret') {
  //   return next();
  // }
  
  // return res.status(401).json({ error: 'Non authentifié' });
  
  next();
};

// Vérifier les rôles (admin, user, etc.)
exports.authorize = (...roles) => {
  return (req, res, next) => {
    // Ici vous pouvez vérifier le rôle de l'utilisateur
    // Pour l'instant, on laisse passer
    next();
  };
};