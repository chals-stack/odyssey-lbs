/* ============================================ */
/* DOSSIER: backend/routes/statsRoutes.js        */
/* ============================================ */

const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// Routes pour les statistiques
router.get('/global', statsController.getGlobalStats);
router.get('/clubs', statsController.getClubStats);
router.get('/period/:period', statsController.getStatsByPeriod);

module.exports = router;