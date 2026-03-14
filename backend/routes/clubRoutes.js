/* ============================================ */
/* DOSSIER: backend/routes/clubRoutes.js         */
/* ============================================ */

const express = require('express');
const router = express.Router();
const clubController = require('../controllers/clubController');

// Routes pour les clubs
router.get('/', clubController.getAllClubs);
router.get('/top', clubController.getTopClubs);
router.get('/:id', clubController.getClubById);
router.put('/:id', clubController.updateClubStats);

module.exports = router;