/* ============================================ */
/* DOSSIER: backend/controllers/userController.js */
/* ============================================ */

const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Récupérer tous les utilisateurs
exports.getAllUsers = async (req, res) => {
  try {
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer un utilisateur par ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const user = users.users.find(u => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Créer un nouvel utilisateur
exports.createUser = async (req, res) => {
  try {
    const userData = req.body;
    const userId = uuidv4();
    
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const newUser = {
      id: userId,
      timestamp: new Date().toISOString(),
      ...userData
    };
    
    users.users.push(newUser);
    
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
    
    res.status(201).json({ success: true, userId, user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mettre à jour un utilisateur
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const userIndex = users.users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    
    users.users[userIndex] = { ...users.users[userIndex], ...updates, updatedAt: new Date().toISOString() };
    
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
    
    res.json({ success: true, user: users.users[userIndex] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Supprimer un utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const usersData = await fs.readFile(USERS_FILE, 'utf-8');
    const users = JSON.parse(usersData);
    
    const userIndex = users.users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    
    users.users.splice(userIndex, 1);
    
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
    
    res.json({ success: true, message: 'Utilisateur supprimé' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};