const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Route de test
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend fonctionne !' });
});

// Route de simulation
app.post('/api/simulate', (req, res) => {
  const { clubs } = req.body;
  
  let programme = 'Bachelor en Management';
  let competences = ['Leadership', 'Gestion de projet'];
  let debouchages = ['Chef de projet', 'Consultant'];

  if (clubs && clubs.includes('Robotique')) {
    programme = 'Bachelor en Intelligence Artificielle & Robotique';
    competences = ['Robotique', 'Programmation', 'IA'];
    debouchages = ['Ingénieur roboticien', 'Développeur IA'];
  }
  
  if (clubs && (clubs.includes('Otaku') || clubs.includes('Jeux Vidéos'))) {
    programme = 'Bachelor en Game Design & Culture Digitale';
    competences = ['Game Design', 'Culture Japonaise', 'Développement'];
    debouchages = ['Game Designer', 'Community Manager'];
  }

  res.json({
    programme,
    competences,
    debouchages
  });
});

// Route pour sauvegarder utilisateur
app.post('/api/user/save', async (req, res) => {
  try {
    const dataDir = path.join(__dirname, 'data');
    const usersFile = path.join(dataDir, 'users.json');

    // Créer le dossier data s'il n'existe pas
    await fs.mkdir(dataDir, { recursive: true });

    // Lire ou créer le fichier users.json
    let users = [];
    try {
      const content = await fs.readFile(usersFile, 'utf-8');
      users = JSON.parse(content);
    } catch {
      users = { users: [] };
    }

    // Ajouter le nouvel utilisateur
    users.users.push({
      id: Date.now(),
      ...req.body,
      timestamp: new Date().toISOString()
    });

    // Sauvegarder
    await fs.writeFile(usersFile, JSON.stringify(users, null, 2));
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route pour les statistiques
app.get('/api/stats', async (req, res) => {
  try {
    const usersFile = path.join(__dirname, 'data', 'users.json');
    let users = { users: [] };
    
    try {
      const content = await fs.readFile(usersFile, 'utf-8');
      users = JSON.parse(content);
    } catch {}

    res.json({ totalVisitors: users.users.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});