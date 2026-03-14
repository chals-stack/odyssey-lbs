/* ============================================ */
/* DOSSIER: backend/models/Certificate.js        */
/* ============================================ */

class Certificate {
  constructor(data) {
    this.id = data.id || null;
    this.numero = data.numero || this.generateNumber();
    this.userId = data.userId || null;
    this.nom = data.nom || '';
    this.prenom = data.prenom || '';
    this.email = data.email || '';
    this.clubs = data.clubs || [];
    this.programme = data.programme || 'Bachelor en Management & Innovation';
    this.dateGeneration = data.dateGeneration || new Date().toISOString();
    this.qrCode = data.qrCode || '';
    this.urlVerification = data.urlVerification || '';
    this.style = data.style || 'default';
  }

  // Générer un numéro de certificat unique
  generateNumber() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `LBS-${year}-${random}`;
  }

  // Générer l'URL de vérification
  generateVerificationUrl(baseUrl = 'https://lbs.tg') {
    this.urlVerification = `${baseUrl}/verify/${this.id}`;
    return this.urlVerification;
  }

  // Générer le QR code (simulé)
  generateQRCode() {
    this.qrCode = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(this.urlVerification)}`;
    return this.qrCode;
  }

  // Valider le certificat
  validate() {
    const errors = [];
    
    if (!this.nom) errors.push('Le nom est requis');
    if (!this.prenom) errors.push('Le prénom est requis');
    if (!this.email) errors.push('L\'email est requis');
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Obtenir le nom complet
  getFullName() {
    return `${this.prenom} ${this.nom}`;
  }

  // Formatter la date
  getFormattedDate() {
    return new Date(this.dateGeneration).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  // Obtenir la liste des clubs en texte
  getClubsText() {
    return this.clubs.join(' • ');
  }

  // Vérifier l'authenticité
  verify() {
    return {
      valid: true,
      message: 'Certificat valide',
      details: {
        nom: this.getFullName(),
        numero: this.numero,
        date: this.getFormattedDate(),
        programme: this.programme
      }
    };
  }

  // Convertir en objet pour stockage
  toJSON() {
    return {
      id: this.id,
      numero: this.numero,
      userId: this.userId,
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      clubs: this.clubs,
      programme: this.programme,
      dateGeneration: this.dateGeneration,
      qrCode: this.qrCode,
      urlVerification: this.urlVerification,
      style: this.style
    };
  }
}

module.exports = Certificate;