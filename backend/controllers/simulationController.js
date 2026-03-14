/* ============================================ */
/* DOSSIER: backend/controllers/simulationController.js */
/* ============================================ */

const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const SIMULATIONS_FILE = path.join(DATA_DIR, 'simulations.json');

// Initialiser le fichier de simulations
const initSimulationsFile = async () => {
  try {
    await fs.access(SIMULATIONS_FILE);
  } catch {
    await fs.writeFile(SIMULATIONS_FILE, JSON.stringify({ simulations: [] }));
  }
};

initSimulationsFile();

// Fonctions utilitaires de recommandation
function getRecommendedProgram(clubs) {
  if (!clubs || clubs.length === 0) return "Bachelor en Management & Innovation";
  
  if (clubs.includes('Robotique') || clubs.includes('Informatique')) {
    return "Bachelor en Intelligence Artificielle & Innovation";
  }
  if (clubs.includes('Otaku') || clubs.includes('Jeux Vidéos')) {
    return "Bachelor en Création Multimédia & Game Design";
  }
  if (clubs.includes('Danse') || clubs.includes('Musique') || clubs.includes('Théâtre')) {
    return "Bachelor en Arts & Culture";
  }
  if (clubs.includes('Football') || clubs.includes('Basket') || clubs.includes('Karaté')) {
    return "Bachelor en Management Sportif";
  }
  return "Bachelor en Management & Entrepreneuriat";
}

function getCompetences(clubs) {
  const competences = [];
  if (!clubs) return ["Leadership", "Gestion de projet", "Communication"];
  
  if (clubs.includes('Robotique')) competences.push("Conception robotique", "Programmation embarquée");
  if (clubs.includes('Informatique')) competences.push("Développement web", "Architecture logicielle");
  if (clubs.includes('Otaku')) competences.push("Culture japonaise", "Localisation de contenu");
  if (clubs.includes('Jeux Vidéos')) competences.push("Game design", "Développement Unity");
  if (clubs.includes('Art Oratoire')) competences.push("Communication", "Leadership", "Éloquence");
  if (clubs.includes('Danse')) competences.push("Expression corporelle", "Chorégraphie");
  if (clubs.includes('Cuisine')) competences.push("Gastronomie", "Gestion culinaire");
  if (clubs.includes('Arts Plastiques')) competences.push("Créativité", "Techniques artistiques");
  if (clubs.includes('Club d\'Anglais')) competences.push("Anglais professionnel", "Traduction");
  if (clubs.includes('Théâtre')) competences.push("Expression théâtrale", "Mise en scène");
  if (clubs.includes('Musique')) competences.push("Théorie musicale", "Pratique instrumentale");
  if (clubs.includes('Football') || clubs.includes('Basket')) competences.push("Esprit d'équipe", "Management sportif");
  if (clubs.includes('Karaté')) competences.push("Discipline", "Arts martiaux");
  
  return [...new Set(competences)]; // Éliminer les doublons
}

function getDebouchages(clubs) {
  const debouchages = [];
  if (!clubs) return ["Chef de projet", "Consultant", "Entrepreneur"];
  
  if (clubs.includes('Robotique')) debouchages.push("Ingénieur roboticien", "Chef de projet R&D");
  if (clubs.includes('Informatique')) debouchages.push("Développeur full-stack", "Architecte logiciel");
  if (clubs.includes('Otaku')) debouchages.push("Chargé de communication internationale", "Localisateur de contenu");
  if (clubs.includes('Jeux Vidéos')) debouchages.push("Game designer", "Développeur de jeux vidéo");
  if (clubs.includes('Art Oratoire')) debouchages.push("Avocat", "Consultant en communication");
  if (clubs.includes('Danse')) debouchages.push("Chorégraphe", "Professeur de danse");
  if (clubs.includes('Cuisine')) debouchages.push("Chef cuisinier", "Restaurateur");
  if (clubs.includes('Arts Plastiques')) debouchages.push("Artiste plasticien", "Designer");
  if (clubs.includes('Club d\'Anglais')) debouchages.push("Traducteur", "Professeur d'anglais");
  if (clubs.includes('Théâtre')) debouchages.push("Comédien", "Metteur en scène");
  if (clubs.includes('Musique')) debouchages.push("Musicien", "Producteur musical");
  if (clubs.includes('Football') || clubs.includes('Basket')) debouchages.push("Manager sportif", "Entraîneur");
  if (clubs.includes('Karaté')) debouchages.push("Instructeur d'arts martiaux", "Coach sportif");
  
  return [...new Set(debouchages)];
}

// Lancer une simulation
exports.runSimulation = async (req, res) => {
  try {
    const { clubs, profil, interets } = req.body;
    
    const simulation = {
      programme: getRecommendedProgram(clubs),
      competences: getCompetences(clubs),
      debouchages: getDebouchages(clubs),
      clubs,
      profil,
      interets,
      timestamp: new Date().toISOString()
    };
    
    // Sauvegarder la simulation
    const simData = await fs.readFile(SIMULATIONS_FILE, 'utf-8');
    const simulations = JSON.parse(simData);
    
    simulations.simulations.push({
      id: Date.now(),
      ...simulation
    });
    
    await fs.writeFile(SIMULATIONS_FILE, JSON.stringify(simulations, null, 2));
    
    res.json(simulation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer l'historique des simulations
exports.getSimulationHistory = async (req, res) => {
  try {
    const simData = await fs.readFile(SIMULATIONS_FILE, 'utf-8');
    const simulations = JSON.parse(simData);
    res.json(simulations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtenir des statistiques sur les simulations
exports.getSimulationStats = async (req, res) => {
  try {
    const simData = await fs.readFile(SIMULATIONS_FILE, 'utf-8');
    const simulations = JSON.parse(simData);
    
    const stats = {
      total: simulations.simulations.length,
      programmes: {},
      competencesPopulaires: {},
      clubsPopulaires: {}
    };
    
    simulations.simulations.forEach(sim => {
      // Compter les programmes
      stats.programmes[sim.programme] = (stats.programmes[sim.programme] || 0) + 1;
      
      // Compter les compétences
      sim.competences.forEach(comp => {
        stats.competencesPopulaires[comp] = (stats.competencesPopulaires[comp] || 0) + 1;
      });
      
      // Compter les clubs
      sim.clubs.forEach(club => {
        stats.clubsPopulaires[club] = (stats.clubsPopulaires[club] || 0) + 1;
      });
    });
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};