import React, { useState } from "react";
import { motion } from "framer-motion";
import GiantNotebook from "../components/GiantNotebook";
import BootScreen from "../components/BootScreen";
import OdysseyProgress from "../components/OdysseyProgress";
import ClubSelector from "../components/ClubSelector";
import CertificateGenerator from "../components/CertificateGenerator";

const HomePage = () => {
  const [notebookComplete, setNotebookComplete] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    profil: "",
    clubs: [],
  });

  const odysseySteps = ["Accueil", "Profil", "Clubs", "Simulation", "Certificat"];

  const handleNext = () => {
    if (currentStep < odysseySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // 1. Afficher le cahier géant d'abord
  if (!notebookComplete) {
    return <GiantNotebook onOpenComplete={() => setNotebookComplete(true)} />;
  }

  // 2. Puis le boot screen
  if (!bootComplete) {
    return <BootScreen onComplete={() => setBootComplete(true)} />;
  }

  // 3. Enfin l'application principale
  return (
    <div style={{ background: "var(--dark-bg)", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <div className="stars">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 7}s`,
            }}
          />
        ))}
      </div>

      <OdysseyProgress steps={odysseySteps} currentStep={currentStep} />

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem", position: "relative", zIndex: 10 }}>
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {currentStep === 0 && <AccueilSection onNext={handleNext} />}
          {currentStep === 1 && (
            <ProfilSection onNext={handleNext} onPrev={handlePrev} setUserData={setUserData} userData={userData} />
          )}
          {currentStep === 2 && (
            <ClubSelector onNext={handleNext} onPrev={handlePrev} setUserData={setUserData} userData={userData} />
          )}
          {currentStep === 3 && (
            <SimulationSection onNext={handleNext} onPrev={handlePrev} userData={userData} />
          )}
          {currentStep === 4 && <CertificateGenerator userData={userData} onPrev={handlePrev} />}
        </motion.div>
      </main>
    </div>
  );
};

// ===== SECTION ACCUEIL =====
const AccueilSection = ({ onNext }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ fontSize: "4rem", fontWeight: "bold", marginBottom: "1.5rem" }}
      >
        <span style={{ background: "linear-gradient(135deg, var(--turquoise), var(--blue-royal))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          L'Odyssée LBS
        </span>
      </motion.h1>

      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ fontSize: "1.25rem", color: "var(--text-dim)", marginBottom: "3rem", maxWidth: "600px", margin: "0 auto 3rem" }}
      >
        Embarquez pour un voyage unique à la découverte de votre avenir à Lomé Business School.
      </motion.p>

      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
        <button onClick={onNext} className="btn-odyssey" style={{ fontSize: "1.125rem", padding: "1rem 2rem" }}>
          Commencer l'Odyssée
        </button>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8 }}
        style={{ marginTop: "4rem", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem", maxWidth: "600px", margin: "4rem auto 0" }}
      >
        {["🚀", "🌊", "⚡"].map((icon, index) => (
          <div key={index} className="animate-float" style={{ fontSize: "3rem" }}>
            {icon}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// ===== SECTION PROFIL =====
const ProfilSection = ({ onNext, onPrev, setUserData, userData }) => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    profil: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserData({ ...userData, ...formData });
    onNext();
  };

  return (
    <div style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem", textAlign: "center" }}>
        <span style={{ background: "linear-gradient(135deg, var(--turquoise), var(--blue-royal))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Votre identité de voyageur
        </span>
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <input
            type="text"
            placeholder="Nom"
            className="minimal-card"
            style={{ padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(64,224,208,0.2)", color: "var(--text-light)" }}
            value={formData.nom}
            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Prénom"
            className="minimal-card"
            style={{ padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(64,224,208,0.2)", color: "var(--text-light)" }}
            value={formData.prenom}
            onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
            required
          />
        </div>

        <input
          type="email"
          placeholder="Email"
          className="minimal-card"
          style={{ padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(64,224,208,0.2)", color: "var(--text-light)" }}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />

        <input
          type="tel"
          placeholder="Téléphone"
          className="minimal-card"
          style={{ padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(64,224,208,0.2)", color: "var(--text-light)" }}
          value={formData.telephone}
          onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
          required
        />

        <input
          type="date"
          className="minimal-card"
          style={{ padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(64,224,208,0.2)", color: "var(--text-light)" }}
          value={formData.dateNaissance}
          onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
          required
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
          {["Bac", "Licence", "Entrepreneur"].map((type) => (
            <button
              key={type}
              type="button"
              className="minimal-card"
              style={{
                padding: "1rem",
                background: "rgba(255,255,255,0.05)",
                border: formData.profil === type ? "2px solid var(--turquoise)" : "1px solid rgba(64,224,208,0.2)",
                color: "var(--text-light)"
              }}
              onClick={() => setFormData({ ...formData, profil: type })}
            >
              {type}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem" }}>
          <button type="button" onClick={onPrev} className="btn-odyssey">
            Retour
          </button>
          <button type="submit" className="btn-odyssey">
            Continuer
          </button>
        </div>
      </form>
    </div>
  );
};

// ===== SECTION SIMULATION =====
const SimulationSection = ({ onNext, onPrev, userData }) => {
  const [simulation, setSimulation] = useState(null);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (!userData?.clubs?.length) return;

    const controller = new AbortController();

    const runSimulation = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Simulation API error: ${response.status}`);
        }

        const data = await response.json();
        setSimulation(data);
      } catch (error) {
        // Fallback local si le backend n'est pas joignable
        const mockSimulation = {
          programme: 'Bachelor en Intelligence Artificielle & Innovation',
          competences: ['Leadership', 'Innovation', 'Gestion de projet', 'Communication'],
          debouchages: ['Chef de projet digital', 'Entrepreneur', 'Consultant'],
        };
        setSimulation(mockSimulation);
      } finally {
        setLoading(false);
      }
    };

    runSimulation();
    return () => controller.abort();
  }, [userData]);

  const handleGetCertificate = async () => {
    try {
      await fetch('/api/user/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...userData, simulation }),
      });
    } catch {
      // Ne bloque pas l'UX si la sauvegarde échoue
    }
    onNext();
  };

  if (loading) {
    return (
      <div className="loading-odyssey" style={{ flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <span className="school-icon">⚡</span>
          <span className="school-icon">🔮</span>
          <span className="school-icon">✨</span>
        </div>
        <p style={{ color: 'var(--turquoise)', marginTop: '2rem' }}>Calcul de votre parcours optimal...</p>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem", textAlign: "center" }}>
        Votre parcours sur mesure
      </h2>

      {simulation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: "grid", gap: "1.5rem" }}
        >
          <div className="minimal-card">
            <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem", color: "var(--turquoise)" }}>
              Programme recommandé
            </h3>
            <p style={{ fontSize: "1.5rem", color: "var(--text-light)" }}>{simulation.programme}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="minimal-card">
              <h3 style={{ fontSize: "1.1rem", fontWeight: "bold", marginBottom: "1rem", color: "var(--turquoise)" }}>
                Compétences développées
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {simulation.competences.map((comp, i) => (
                  <li key={i} style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: "var(--turquoise)" }}>→</span>
                    {comp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="minimal-card">
              <h3 style={{ fontSize: "1.1rem", fontWeight: "bold", marginBottom: "1rem", color: "var(--turquoise)" }}>
                Débouchés
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {simulation.debouchages.map((deb, i) => (
                  <li key={i} style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: "var(--turquoise)" }}>→</span>
                    {deb}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="minimal-card">
            <h3 style={{ fontSize: "1.1rem", fontWeight: "bold", marginBottom: "1rem", color: "var(--turquoise)" }}>
              Clubs intégrés
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {userData.clubs.map((club, i) => (
                <span key={i} style={{ padding: "0.5rem 1rem", background: "rgba(64,224,208,0.2)", borderRadius: "2rem" }}>
                  {club}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem" }}>
        <button onClick={onPrev} className="btn-odyssey">
          Retour
        </button>
        <button onClick={handleGetCertificate} className="btn-odyssey">
          Obtenir mon certificat
        </button>
      </div>
    </div>
  );
};

export default HomePage;