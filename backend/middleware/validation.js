/* ============================================ */
/* DOSSIER: backend/middleware/validation.js     */
/* ============================================ */

// Validation des données utilisateur
exports.validateUser = (req, res, next) => {
  const { nom, prenom, email, telephone } = req.body;
  const errors = [];

  // Validation nom
  if (!nom || nom.length < 2) {
    errors.push('Le nom doit contenir au moins 2 caractères');
  }

  // Validation prénom
  if (!prenom || prenom.length < 2) {
    errors.push('Le prénom doit contenir au moins 2 caractères');
  }

  // Validation email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Email invalide');
  }

  // Validation téléphone Togo
  const phoneRegex = /^\+228\d{8}$/;
  if (telephone && !phoneRegex.test(telephone)) {
    errors.push('Numéro de téléphone invalide (format: +228XXXXXXXX)');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

// Validation des clubs sélectionnés
exports.validateClubs = (req, res, next) => {
  const { clubs } = req.body;

  if (!clubs || !Array.isArray(clubs)) {
    return res.status(400).json({ error: 'La liste des clubs est requise' });
  }

  if (clubs.length < 3) {
    return res.status(400).json({ error: 'Sélectionnez au moins 3 clubs' });
  }

  if (clubs.length > 5) {
    return res.status(400).json({ error: 'Maximum 5 clubs autorisés' });
  }

  next();
};

// Validation de la simulation
exports.validateSimulation = (req, res, next) => {
  const { profil, clubs } = req.body;

  if (!profil) {
    return res.status(400).json({ error: 'Le profil est requis' });
  }

  if (!['Bac', 'Licence', 'Entrepreneur'].includes(profil)) {
    return res.status(400).json({ error: 'Profil invalide' });
  }

  if (!clubs || !Array.isArray(clubs) || clubs.length === 0) {
    return res.status(400).json({ error: 'Sélectionnez au moins un club' });
  }

  next();
};