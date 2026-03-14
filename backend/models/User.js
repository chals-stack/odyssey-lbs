/* ============================================ */
/* DOSSIER: backend/models/User.js               */
/* ============================================ */

class User {
  constructor(data) {
    this.id = data.id || null;
    this.nom = data.nom || '';
    this.prenom = data.prenom || '';
    this.email = data.email || '';
    this.telephone = data.telephone || '';
    this.dateNaissance = data.dateNaissance || '';
    this.profil = data.profil || '';
    this.serie = data.serie || '';
    this.etablissement = data.etablissement || '';
    this.ville = data.ville || '';
    this.clubs = data.clubs || [];
    this.interets = data.interets || [];
    this.timestamp = data.timestamp || new Date().toISOString();
    this.certificate = data.certificate || null;
  }

  // Valider les données de l'utilisateur
  validate() {
    const errors = [];
    
    if (!this.nom) errors.push('Le nom est requis');
    if (!this.prenom) errors.push('Le prénom est requis');
    if (!this.email) errors.push('L\'email est requis');
    if (!this.telephone) errors.push('Le téléphone est requis');
    
    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.email && !emailRegex.test(this.email)) {
      errors.push('Email invalide');
    }
    
    // Validation téléphone Togo
    const phoneRegex = /^\+228\d{8}$/;
    if (this.telephone && !phoneRegex.test(this.telephone)) {
      errors.push('Numéro de téléphone invalide (format: +228XXXXXXXX)');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Formater le nom complet
  getFullName() {
    return `${this.prenom} ${this.nom}`;
  }

  // Obtenir l'âge
  getAge() {
    if (!this.dateNaissance) return null;
    const today = new Date();
    const birthDate = new Date(this.dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  // Convertir en objet pour stockage
  toJSON() {
    return {
      id: this.id,
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      telephone: this.telephone,
      dateNaissance: this.dateNaissance,
      profil: this.profil,
      serie: this.serie,
      etablissement: this.etablissement,
      ville: this.ville,
      clubs: this.clubs,
      interets: this.interets,
      timestamp: this.timestamp,
      certificate: this.certificate
    };
  }
}

module.exports = User;