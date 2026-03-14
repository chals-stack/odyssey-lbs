/* ================================================ */
/* DOSSIER: frontend/components/ClubSelector.jsx    */
/* ================================================ */

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ClubSelector = ({ onNext, onPrev, setUserData, userData }) => {
  const [selectedClubs, setSelectedClubs] = useState([]);

  const clubs = [
    // Top 7 clubs majeurs
    { id: 1, nom: "Robotique", icone: "🤖", couleur: "#00ff00", categorie: "Top", description: "Construisez l'avenir" },
    { id: 2, nom: "Informatique", icone: "💻", couleur: "#0088ff", categorie: "Top", description: "Codez le monde de demain" },
    { id: 3, nom: "Otaku", icone: "🎌", couleur: "#ff69b4", categorie: "Top", description: "Culture japonaise et mangas" },
    { id: 4, nom: "Jeux Vidéos", icone: "👾", couleur: "#ff00ff", categorie: "Top", description: "Game design et esports" },
    { id: 5, nom: "Danse", icone: "💃", couleur: "#ff6b6b", categorie: "Top", description: "Exprimez-vous par le mouvement" },
    { id: 6, nom: "Art Oratoire", icone: "🎤", couleur: "#f39c12", categorie: "Top", description: "Maîtrisez l'art de la parole" },
    { id: 7, nom: "Cuisine", icone: "🍳", couleur: "#e67e22", categorie: "Top", description: "Gastronomie et créativité" },
    
    // 7 clubs secondaires
    { id: 8, nom: "Arts Plastiques", icone: "🎨", couleur: "#9b59b6", categorie: "Secondaire", description: "Libérez votre créativité" },
    { id: 9, nom: "Club d'Anglais", icone: "🇬🇧", couleur: "#3498db", categorie: "Secondaire", description: "Perfect your English" },
    { id: 10, nom: "Théâtre", icone: "🎭", couleur: "#e74c3c", categorie: "Secondaire", description: "Vivez vos personnages" },
    { id: 11, nom: "Musique", icone: "🎵", couleur: "#f1c40f", categorie: "Secondaire", description: "Harmonie et rythme" },
    { id: 12, nom: "Football", icone: "⚽", couleur: "#27ae60", categorie: "Secondaire", description: "Esprit d'équipe" },
    { id: 13, nom: "Basket", icone: "🏀", couleur: "#e67e22", categorie: "Secondaire", description: "Dunks et tirs" },
    { id: 14, nom: "Karaté", icone: "🥋", couleur: "#c0392b", categorie: "Secondaire", description: "Discipline et maîtrise" }
  ];

  const handleClubToggle = (clubId) => {
    if (selectedClubs.includes(clubId)) {
      setSelectedClubs(selectedClubs.filter(id => id !== clubId));
    } else if (selectedClubs.length < 5) {
      setSelectedClubs([...selectedClubs, clubId]);
    }
  };

  const handleNext = () => {
    const selectedClubNames = selectedClubs.map(id => 
      clubs.find(c => c.id === id).nom
    );
    setUserData({ ...userData, clubs: selectedClubNames });
    onNext();
  };

  const topClubs = clubs.filter(c => c.categorie === 'Top');
  const otherClubs = clubs.filter(c => c.categorie === 'Secondaire');

  return (
    <div className="w-full max-w-6xl mx-auto">
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-bold mb-4 text-center"
        style={{ color: 'var(--text-light)' }}
      >
        <span style={{ background: 'linear-gradient(135deg, var(--turquoise), var(--blue-royal))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Choisissez votre légende
        </span>
      </motion.h2>

      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center text-dim mb-8"
      >
        Sélectionnez 3 à 5 clubs pour façonner votre odyssée
      </motion.p>

      {/* Top 7 clubs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {topClubs.map((club, index) => (
          <motion.div
            key={club.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: club.id === 3 ? 2 : club.id === 4 ? -2 : 0 }}
            className={`minimal-card relative cursor-pointer ${
              selectedClubs.includes(club.id) ? 'border-turquoise shadow-lg' : ''
            }`}
            onClick={() => handleClubToggle(club.id)}
          >
            {(club.id === 3 || club.id === 4) && (
              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xs"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                🔥
              </motion.div>
            )}
            
            <div className="text-6xl mb-4 text-center" style={{ color: club.couleur }}>
              {club.icone}
            </div>
            
            <h3 className="text-xl font-bold text-center mb-2" style={{ color: 'var(--text-light)' }}>{club.nom}</h3>
            <p className="text-sm text-dim text-center">{club.description}</p>
            
            {club.id === 3 && (
              <motion.div
                className="mt-4 flex justify-center gap-2"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span>🎴</span>
                <span>🗾</span>
                <span>⛩️</span>
              </motion.div>
            )}
            
            {club.id === 4 && (
              <motion.div
                className="mt-4 flex justify-center gap-2"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span>🎮</span>
                <span>🕹️</span>
                <span>👾</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Autres clubs */}
      <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--turquoise)' }}>Découvrez aussi...</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {otherClubs.map((club, index) => (
          <motion.div
            key={club.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
            whileHover={{ scale: 1.1 }}
            className={`p-4 rounded-lg text-center cursor-pointer transition-all ${
              selectedClubs.includes(club.id) 
                ? 'bg-turquoise/20 border border-turquoise' 
                : 'bg-white/5 hover:bg-white/10'
            }`}
            onClick={() => handleClubToggle(club.id)}
          >
            <span className="text-3xl">{club.icone}</span>
            <p className="text-sm mt-2" style={{ color: 'var(--text-light)' }}>{club.nom}</p>
          </motion.div>
        ))}
      </div>

      {/* Barre de sélection */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-md rounded-full px-6 py-3"
      >
        <p style={{ color: 'white' }}>
          {selectedClubs.length} / 5 clubs sélectionnés
        </p>
      </motion.div>

      <div className="flex justify-between mt-8">
        <button onClick={onPrev} className="btn-odyssey">
          Retour
        </button>
        <button 
          onClick={handleNext}
          disabled={selectedClubs.length < 3}
          className={`btn-odyssey ${selectedClubs.length < 3 ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Simuler mon parcours
        </button>
      </div>
    </div>
  );
};

export default ClubSelector;