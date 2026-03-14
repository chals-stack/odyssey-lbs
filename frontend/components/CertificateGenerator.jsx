/* ==================================================== */
/* DOSSIER: frontend/components/CertificateGenerator.jsx */
/* ==================================================== */

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CertificateGenerator = ({ userData, onPrev }) => {
  const certificateRef = useRef(null);

  const generatePDF = async () => {
    const element = certificateRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#0a1929'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`LBS-Certificat-${userData.nom}-${userData.prenom}.pdf`);
  };

  const generateNFT = async () => {
    // Logique pour générer un NFT du certificat
    alert('Fonctionnalité NFT bientôt disponible !');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-bold mb-8 text-center"
        style={{ color: 'var(--text-light)' }}
      >
        Votre certificat de l'Odyssée
      </motion.h2>

      {/* Certificat */}
      <motion.div
        ref={certificateRef}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring' }}
        className="relative bg-gradient-to-br from-blue-900 to-blue-600 rounded-2xl p-12 mb-8 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e3a8a, #4169e1)' }}
      >
        {/* Éléments décoratifs */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 border-t-4 border-l-4 border-turquoise/30 rounded-tl-3xl" />
          <div className="absolute bottom-10 right-10 w-20 h-20 border-b-4 border-r-4 border-turquoise/30 rounded-br-3xl" />
        </div>

        {/* Motifs de fond */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute text-6xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            >
              {i % 2 === 0 ? '⚡' : '🌊'}
            </div>
          ))}
        </div>

        {/* Contenu du certificat */}
        <div className="relative z-10" style={{ color: 'white' }}>
          <h1 className="text-4xl font-bold text-center mb-2">
            LOMÉ BUSINESS SCHOOL
          </h1>
          <p className="text-center mb-8" style={{ color: 'var(--turquoise)' }}>
            L'Odyssée du Savoir
          </p>

          <div className="text-center mb-8">
            <p className="text-lg mb-4">Ce certificat est décerné à</p>
            <p className="text-4xl font-bold mb-4" style={{ background: 'linear-gradient(135deg, var(--turquoise), var(--blue-royal))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {userData.nom} {userData.prenom}
            </p>
            <p className="text-xl">Pour avoir complété l'Odyssée LBS</p>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-2" style={{ color: 'var(--turquoise)' }}>Parcours simulé</h3>
              <p>Bachelor en Management & Innovation</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2" style={{ color: 'var(--turquoise)' }}>Clubs intégrés</h3>
              <div className="flex flex-wrap gap-2">
                {userData.clubs && userData.clubs.map((club, i) => (
                  <span key={i} className="text-sm bg-white/20 px-3 py-1 rounded-full">
                    {club}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm" style={{ color: 'var(--text-dim)' }}>Fait à Lomé, le {new Date().toLocaleDateString()}</p>
              <p className="text-sm mt-4" style={{ color: 'var(--text-dim)' }}>Le Directeur Général</p>
              <p className="font-semibold mt-2">Dr. Koffi A.</p>
            </div>
            <div className="text-right">
              <p className="text-xs" style={{ color: 'var(--text-dim)' }}>N° LBS-{Date.now()}</p>
              <div className="mt-4 w-24 h-24 bg-white/10 rounded-lg flex items-center justify-center">
                <span className="text-4xl">🎓</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button onClick={onPrev} className="btn-odyssey">
          Retour
        </button>
        
        <div className="flex gap-4">
          <button onClick={generatePDF} className="btn-odyssey">
            Télécharger PDF
          </button>
          
          <button onClick={generateNFT} className="btn-odyssey">
            Mint en NFT
          </button>
          
          <button className="btn-odyssey">
            Partager
          </button>
        </div>
      </div>

      {/* Exemple Cédric */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 p-6 bg-white/5 rounded-lg text-center"
      >
        <p className="text-dim">Exemple inspirant :</p>
        <p className="text-xl font-bold mt-2" style={{ color: 'var(--turquoise)' }}>
          AMOUZOU-ABLO Cédric Jean-Marc
        </p>
        <p className="text-sm text-dim mt-2">
          Otaku Club • Jeux Vidéos • Robotique • Art Oratoire
        </p>
      </motion.div>
    </div>
  );
};

export default CertificateGenerator;