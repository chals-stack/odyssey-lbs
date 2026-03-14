/* ============================================ */
/* DOSSIER: backend/routes/certificateRoutes.js  */
/* ============================================ */

const express = require('express');
const router = express.Router();
const certificateController = require('../controllers/certificateController');

// Routes pour les certificats
router.post('/generate', certificateController.generateCertificate);
router.get('/:id', certificateController.getCertificateById);
router.get('/number/:numero', certificateController.getCertificateByNumber);
router.get('/verify/:id', certificateController.verifyCertificate);
router.get('/user/:email', certificateController.getUserCertificates);

module.exports = router;