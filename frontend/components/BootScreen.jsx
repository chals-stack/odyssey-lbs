import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BootScreen = ({ onComplete }) => {
  const [bootStep, setBootStep] = useState(0);
  const [showOdyssey, setShowOdyssey] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Important : éviter l'hydratation
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const bootSequence = async () => {
      await new Promise(r => setTimeout(r, 1000));
      setBootStep(1);
      await new Promise(r => setTimeout(r, 800));
      setBootStep(2);
      await new Promise(r => setTimeout(r, 1200));
      setBootStep(3);
      await new Promise(r => setTimeout(r, 500));
      setShowOdyssey(true);
      await new Promise(r => setTimeout(r, 2000));
      onComplete();
    };
    bootSequence();
  }, [isClient, onComplete]);

  // Pas d'éléments aléatoires pendant le rendu serveur
  if (!isClient) {
    return <div className="boot-screen" style={{ background: 'black' }} />;
  }

  const codeLines = [];
  for (let i = 0; i < 8; i++) {
    codeLines.push({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
    });
  }

  return (
    <AnimatePresence>
      {!showOdyssey ? (
        <motion.div 
          className="boot-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="code-lines">
            {codeLines.map(line => (
              <motion.div
                key={line.id}
                className="code-line"
                style={{ left: `${line.left}%` }}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: "100vh", opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: line.duration,
                  delay: line.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                system_{line.id}.init
              </motion.div>
            ))}
          </div>

          <div className="terminal-container">
            {bootStep === 0 && (
              <div className="terminal-text">
                <span style={{ color: '#0f0' }}>&gt;&gt;</span> Initializing LBS Odyssey...
              </div>
            )}
            {bootStep === 1 && (
              <div className="terminal-text">
                <span style={{ color: '#0f0' }}>&gt;&gt;</span> Loading neural interface...
              </div>
            )}
            {bootStep === 2 && (
              <div className="terminal-text">
                <span style={{ color: '#0f0' }}>&gt;&gt;</span> Connecting to LBS mainframe...
              </div>
            )}
            {bootStep === 3 && (
              <div className="terminal-text">
                <span style={{ color: '#0f0' }}>&gt;&gt;</span> Welcome to the Odyssey.
              </div>
            )}
          </div>
        </motion.div>
      ) : (
        <div className="odyssey-loading">
          <div style={{ display: "flex", gap: "1rem", fontSize: "2rem" }}>
            <span style={{ animation: "bounceRotate 1.5s infinite" }}>📚</span>
            <span style={{ animation: "bounceRotate 1.5s infinite 0.2s" }}>🎓</span>
            <span style={{ animation: "bounceRotate 1.5s infinite 0.4s" }}>⚡</span>
            <span style={{ animation: "bounceRotate 1.5s infinite 0.6s" }}>💻</span>
            <span style={{ animation: "bounceRotate 1.5s infinite 0.8s" }}>🌊</span>
          </div>
          <p style={{ marginTop: "2rem", color: "var(--turquoise)" }}>
            Embarquement vers l'Odyssée LBS...
          </p>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BootScreen;