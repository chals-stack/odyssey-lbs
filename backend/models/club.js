/* ============================================ */
/* DOSSIER: backend/models/Club.js               */
/* ============================================ */

class Club {
  constructor(data) {
    this.id = data.id || null;
    this.nom = data.nom || '';
    this.icone = data.icone || '';
    this.couleur = data.couleur || '#40e0d0';
    this.categorie = data.categorie || 'Secondaire';
    this.description = data.description || '';
    this.membres = data.membres || 0;
    this.evenements = data.evenements || [];
    this.president = data.president || '';
    this.dateCreation = data.dateCreation || null;
  }

  // Liste statique de tous les clubs LBS
  static getAllClubs() {
    return [
      // Top clubs
      new Club({ id: 1, nom: "Robotique", icone: "🤖", couleur: "#00ff00", categorie: "Top", description: "Construisez l'avenir", membres: 0 }),
      new Club({ id: 2, nom: "Informatique", icone: "💻", couleur: "#0088ff", categorie: "Top", description: "Codez le monde de demain", membres: 0 }),
      new Club({ id: 3, nom: "Otaku", icone: "🎌", couleur: "#ff69b4", categorie: "Top", description: "Culture japonaise et mangas", membres: 0 }),
      new Club({ id: 4, nom: "Jeux Vidéos", icone: "👾", couleur: "#ff00ff", categorie: "Top", description: "Game design et esports", membres: 0 }),
      new Club({ id: 5, nom: "Danse", icone: "💃", couleur: "#ff6b6b", categorie: "Top", description: "Exprimez-vous par le mouvement", membres: 0 }),
      new Club({ id: 6, nom: "Art Oratoire", icone: "🎤", couleur: "#f39c12", categorie: "Top", description: "Maîtrisez l'art de la parole", membres: 0 }),
      new Club({ id: 7, nom: "Cuisine", icone: "🍳", couleur: "#e67e22", categorie: "Top", description: "Gastronomie et créativité", membres: 0 }),
      
      // Clubs secondaires
      new Club({ id: 8, nom: "Arts Plastiques", icone: "🎨", couleur: "#9b59b6", categorie: "Secondaire", description: "Libérez votre créativité", membres: 0 }),
      new Club({ id: 9, nom: "Club d'Anglais", icone: "🇬🇧", couleur: "#3498db", categorie: "Secondaire", description: "Perfect your English", membres: 0 }),
      new Club({ id: 10, nom: "Théâtre", icone: "🎭", couleur: "#e74c3c", categorie: "Secondaire", description: "Vivez vos personnages", membres: 0 }),
      new Club({ id: 11, nom: "Musique", icone: "🎵", couleur: "#f1c40f", categorie: "Secondaire", description: "Harmonie et rythme", membres: 0 }),
      new Club({ id: 12, nom: "Football", icone: "⚽", couleur: "#27ae60", categorie: "Secondaire", description: "Esprit d'équipe", membres: 0 }),
      new Club({ id: 13, nom: "Basket", icone: "🏀", couleur: "#e67e22", categorie: "Secondaire", description: "Dunks et tirs", membres: 0 }),
      new Club({ id: 14, nom: "Karaté", icone: "🥋", couleur: "#c0392b", categorie: "Secondaire", description: "Discipline et maîtrise", membres: 0 })
    ];
  }

  // Ajouter un membre
  addMember() {
    this.membres++;
  }

  // Retirer un membre
  removeMember() {
    if (this.membres > 0) {
      this.membres--;
    }
  }

  // Obtenir la popularité en étoiles
  getPopularityStars() {
    if (this.membres >= 20) return '⭐⭐⭐⭐⭐';
    if (this.membres >= 15) return '⭐⭐⭐⭐';
    if (this.membres >= 10) return '⭐⭐⭐';
    if (this.membres >= 5) return '⭐⭐';
    return '⭐';
  }

  // Vérifier si c'est un club top
  isTopClub() {
    return this.categorie === 'Top';
  }

  // Convertir en objet pour stockage
  toJSON() {
    return {
      id: this.id,
      nom: this.nom,
      icone: this.icone,
      couleur: this.couleur,
      categorie: this.categorie,
      description: this.description,
      membres: this.membres,
      evenements: this.evenements,
      president: this.president,
      dateCreation: this.dateCreation
    };
  }
}

module.exports = Club;