/* ============================================ */
/* DOSSIER: backend/controllers/clubController.js */
/* ============================================ */

const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const CLUBS_FILE = path.join(DATA_DIR, 'clubs.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Récupérer tous les clubs avec statistiques
exports.getAllClubs = async (req, res) => {
  try {
    const clubsData = await fs.readFile(CLUBS_FILE, 'utf-8');
    const clubs = JSON.parse(clubsData);
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer un club spécifique
exports.getClubById = async (req, res) => {
  try {
    const { id } = req.params;
    const clubsData = await fs.readFile(CLUBS_FILE, 'utf-8');
    const clubs = JSON.parse(clubsData);
    
    const club = clubs.clubs.find(c => c.id === parseInt(id));
    if (!club) {
      return res.status(404).json({ error: 'Club non trouvé' });
    }
    
    // Récupérer les membres du club
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const membres = users.users.filter(u => u.clubs && u.clubs.includes(club.nom));
    
    res.json({
      ...club,
      membres: membres.length,
      listeMembres: membres.map(m => ({ nom: m.nom, prenom: m.prenom, email: m.email }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mettre à jour les statistiques d'un club
exports.updateClubStats = async (req, res) => {
  try {
    const { id } = req.params;
    const { membres } = req.body;
    
    const clubsData = await fs.readFile(CLUBS_FILE, 'utf-8');
    const clubs = JSON.parse(clubsData);
    
    const clubIndex = clubs.clubs.findIndex(c => c.id === parseInt(id));
    if (clubIndex === -1) {
      return res.status(404).json({ error: 'Club non trouvé' });
    }
    
    clubs.clubs[clubIndex].membres = membres;
    clubs.clubs[clubIndex].updatedAt = new Date().toISOString();
    
    await fs.writeFile(CLUBS_FILE, JSON.stringify(clubs, null, 2));
    
    res.json({ success: true, club: clubs.clubs[clubIndex] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtenir les clubs les plus populaires
exports.getTopClubs = async (req, res) => {
  try {
    const clubsData = await fs.readFile(CLUBS_FILE, 'utf-8');
    const clubs = JSON.parse(clubsData);
    
    const topClubs = clubs.clubs
      .sort((a, b) => b.membres - a.membres)
      .slice(0, 5);
    
    res.json(topClubs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};