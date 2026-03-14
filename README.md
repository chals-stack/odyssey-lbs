# 🚀 LBS Odyssey - Lomé Business School

Bienvenue dans l'application interactive LBS Odyssey pour les journées portes ouvertes de Lomé Business School.

## 📋 Description

LBS Odyssey est une expérience immersive qui permet aux visiteurs de :
- Découvrir les 14 clubs de l'école (avec focus sur Otaku et Jeux Vidéos)
- Simuler leur parcours académique personnalisé
- Obtenir un certificat unique de leur passage
- Vivre une odyssée numérique avec animations et transitions

## 🎨 Palette de couleurs
- Turquoise : #40e0d0
- Bleu Roi : #4169e1
- Fond sombre : #0a1929

## 🛠️ Technologies utilisées
- Frontend : Next.js, React, Framer Motion
- Backend : Node.js, Express
- Stockage : JSON (fichiers)
- Animations : CSS, Framer Motion, Three.js
- PDF : html2canvas, jspdf

## 📁 Structure du projet

## ✅ Lancer le projet (local)

### Option simple (depuis la racine)

```bash
npm install
npm run dev:backend
```

Dans un 2e terminal :

```bash
npm run dev:frontend
```

### Backend (Express)

```bash
cd backend
npm install
npm run dev
```

Le backend lit `.env` s'il existe dans `backend/.env` ou à la racine (`.env`).

### Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Ouvrir `http://localhost:3000`.

Le frontend appelle le backend via `/api/*` (proxy Next.js). Par défaut, le proxy pointe vers `http://localhost:5000`.

## 🐳 Docker

```bash
docker compose up --build
```

Ouvrir `http://localhost:3000` (frontend) et `http://localhost:5000` (backend).
