/* ============================================ */
/* DOSSIER: backend/controllers/statsController.js */
/* ============================================ */

const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const CLUBS_FILE = path.join(DATA_DIR, 'clubs.json');
const SIMULATIONS_FILE = path.join(DATA_DIR, 'simulations.json');
const CERTIFICATES_FILE = path.join(DATA_DIR, 'certificates.json');

// Obtenir les statistiques globales
exports.getGlobalStats = async (req, res) => {
  try {
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const clubsData = await fs.readFile(CLUBS_FILE, 'utf-8');
    const simData = await fs.readFile(SIMULATIONS_FILE, 'utf-8');
    const certData = await fs.readFile(CERTIFICATES_FILE, 'utf-8');
    
    const users = JSON.parse(usersData);
    const clubs = JSON.parse(clubsData);
    const simulations = JSON.parse(simData);
    const certificates = JSON.parse(certData);
    
    // Calculer les statistiques
    const stats = {
      totalVisitors: users.users.length,
      totalSimulations: simulations.simulations.length,
      totalCertificates: certificates.certificates.length,
      clubs: clubs.clubs,
      recentActivity: {
        last24h: users.users.filter(u => {
          const date = new Date(u.timestamp);
          const now = new Date();
          return (now - date) < 24 * 60 * 60 * 1000;
        }).length,
        last7days: users.users.filter(u => {
          const date = new Date(u.timestamp);
          const now = new Date();
          return (now - date) < 7 * 24 * 60 * 60 * 1000;
        }).length
      },
      profilDistribution: {
        bac: users.users.filter(u => u.profil === 'Bac').length,
        licence: users.users.filter(u => u.profil === 'Licence').length,
        entrepreneur: users.users.filter(u => u.profil === 'Entrepreneur').length
      }
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtenir les statistiques des clubs
exports.getClubStats = async (req, res) => {
  try {
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const clubStats = {};
    
    // Initialiser tous les clubs à 0
    const clubs = [
      "Robotique", "Informatique", "Otaku", "Jeux Vidéos", "Danse", 
      "Art Oratoire", "Cuisine", "Arts Plastiques", "Club d'Anglais", 
      "Théâtre", "Musique", "Football", "Basket", "Karaté"
    ];
    
    clubs.forEach(club => {
      clubStats[club] = 0;
    });
    
    // Compter les inscriptions
    users.users.forEach(user => {
      if (user.clubs) {
        user.clubs.forEach(club => {
          if (clubStats[club] !== undefined) {
            clubStats[club]++;
          }
        });
      }
    });
    
    // Convertir en tableau pour le tri
    const clubArray = Object.entries(clubStats).map(([nom, membres]) => ({
      nom,
      membres,
      popularite: membres > 10 ? '⭐⭐⭐⭐⭐' : membres > 5 ? '⭐⭐⭐⭐' : membres > 2 ? '⭐⭐⭐' : '⭐⭐'
    }));
    
    res.json(clubArray.sort((a, b) => b.membres - a.membres));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtenir les statistiques par période
exports.getStatsByPeriod = async (req, res) => {
  try {
    const { period } = req.params; // day, week, month, year
    
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const now = new Date();
    let startDate;
    
    switch(period) {
      case 'day':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(0);
    }
    
    const filteredUsers = users.users.filter(u => new Date(u.timestamp) >= startDate);
    
    const stats = {
      total: filteredUsers.length,
      byProfil: {
        bac: filteredUsers.filter(u => u.profil === 'Bac').length,
        licence: filteredUsers.filter(u => u.profil === 'Licence').length,
        entrepreneur: filteredUsers.filter(u => u.profil === 'Entrepreneur').length
      },
      byDay: {}
    };
    
    // Grouper par jour
    filteredUsers.forEach(user => {
      const day = new Date(user.timestamp).toLocaleDateString();
      stats.byDay[day] = (stats.byDay[day] || 0) + 1;
    });
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};