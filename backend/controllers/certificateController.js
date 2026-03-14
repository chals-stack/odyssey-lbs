/* ============================================ */
/* DOSSIER: backend/controllers/certificateController.js */
/* ============================================ */

const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '..', 'data');
const CERTIFICATES_FILE = path.join(DATA_DIR, 'certificates.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Initialiser le fichier de certificats
const initCertificatesFile = async () => {
  try {
    await fs.access(CERTIFICATES_FILE);
  } catch {
    await fs.writeFile(CERTIFICATES_FILE, JSON.stringify({ certificates: [] }));
  }
};

initCertificatesFile();

// Générer un certificat
exports.generateCertificate = async (req, res) => {
  try {
    const userData = req.body;
    const certificateId = uuidv4();
    const certificateNumber = `LBS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;
    
    // Créer l'objet certificat
    const certificate = {
      id: certificateId,
      numero: certificateNumber,
      userId: userData.id || null,
      nom: userData.nom,
      prenom: userData.prenom,
      email: userData.email,
      clubs: userData.clubs || [],
      programme: userData.programme || "Bachelor en Management & Innovation",
      dateGeneration: new Date().toISOString(),
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://lbs.tg/verify/${certificateId}`,
      urlVerification: `https://lbs.tg/verify/${certificateId}`
    };
    
    // Sauvegarder le certificat
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    const certificates = JSON.parse(certData);
    
    certificates.certificates.push(certificate);
    
    await fs.writeFile(CERTIFICATES_FILE, JSON.stringify(certificates, null, 2));
    
    // Mettre à jour l'utilisateur si existant
    if (userData.email) {
      const usersData = await fs.readFile(USERS_FILE, 'utf-8');
      const users = JSON.parse(usersData);
      
      const userIndex = users.users.findIndex(u => u.email === userData.email);
      if (userIndex !== -1) {
        users.users[userIndex].certificate = {
          id: certificateId,
          numero: certificateNumber,
          dateGeneration: certificate.dateGeneration
        };
        await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
      }
    }
    
    res.json({
      success: true,
      certificate
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer un certificat par ID
exports.getCertificateById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    const certificates = JSON.parse(certData);
    
    const certificate = certificates.certificates.find(c => c.id === id);
    if (!certificate) {
      return res.status(404).json({ error: 'Certificat non trouvé' });
    }
    
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer un certificat par numéro
exports.getCertificateByNumber = async (req, res) => {
  try {
    const { numero } = req.params;
    
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    const certificates = JSON.parse(certData);
    
    const certificate = certificates.certificates.find(c => c.numero === numero);
    if (!certificate) {
      return res.status(404).json({ error: 'Certificat non trouvé' });
    }
    
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Vérifier l'authenticité d'un certificat
exports.verifyCertificate = async (req, res) => {
  try {
    const { id } = req.params;
    
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    const certificates = JSON.parse(certData);
    
    const certificate = certificates.certificates.find(c => c.id === id);
    if (!certificate) {
      return res.json({
        valid: false,
        message: 'Certificat non trouvé dans notre base de données'
      });
    }
    
    res.json({
      valid: true,
      message: 'Certificat valide',
      certificate: {
        nom: certificate.nom,
        prenom: certificate.prenom,
        numero: certificate.numero,
        dateGeneration: certificate.dateGeneration,
        programme: certificate.programme
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer tous les certificats d'un utilisateur
exports.getUserCertificates = async (req, res) => {
  try {
    const { email } = req.params;
    
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    const certificates = JSON.parse(certData);
    
    const userCertificates = certificates.certificates.filter(c => c.email === email);
    
    res.json(userCertificates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};