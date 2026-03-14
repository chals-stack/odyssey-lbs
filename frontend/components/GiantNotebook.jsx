import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GiantNotebook = ({ onOpenComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Séquence d'ouverture
    const timer1 = setTimeout(() => setIsOpen(true), 1000);
    const timer2 = setTimeout(() => {
      setShowContent(true);
      setTimeout(() => {
        if (onOpenComplete) onOpenComplete();
      }, 2000);
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onOpenComplete]);

  return (
    <div className="notebook-container">
      {/* Cahier */}
      <motion.div
        className="notebook"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Couverture qui s'ouvre */}
        <motion.div
          className="notebook-cover"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpen ? -180 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <div className="cover-front">
            <h1 className="cover-title">L'Odyssée LBS</h1>
            <div className="cover-icon">📚</div>
            <p className="cover-subtitle">Carnet de voyage</p>
          </div>
          <div className="cover-back">
            <p>Lomé Business School</p>
          </div>
        </motion.div>

        {/* Pages intérieures */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="notebook-pages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="page">
                <h2>Bienvenue dans l'aventure</h2>
                <p>Ce carnet renferme les secrets de ton futur à Lomé Business School.</p>
                <div className="page-icon">🔮</div>
              </div>
              <div className="page">
                <h2>Choisis ta voie</h2>
                <p>14 clubs t'attendent pour façonner ton parcours.</p>
                <div className="page-icons">
                  <span>🤖</span>
                  <span>🎌</span>
                  <span>👾</span>
                  <span>💻</span>
                  <span>🎤</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Message de transition */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            className="notebook-transition"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p>Prépare-toi pour l'Odyssée...</p>
            <div className="loading-dots">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiantNotebook;