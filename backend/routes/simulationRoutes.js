/* ============================================ */
/* DOSSIER: backend/routes/simulationRoutes.js   */
/* ============================================ */

const express = require('express');
const router = express.Router();
const simulationController = require('../controllers/simulationController');

// Routes pour les simulations
router.post('/', simulationController.runSimulation);
router.get('/history', simulationController.getSimulationHistory);
router.get('/stats', simulationController.getSimulationStats);

module.exports = router;