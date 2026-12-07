# RPG en ligne : interface (front-end)

Site permettant de créer un compte et de jouer à un RPG 2D au tour par tour dans le navigateur. Projet d’examen du titre professionnel Développeur Web et Web Mobile. L’objectif principal était de construire le site : le jeu lui-même reste peu développé.

API : [rpg-back](https://github.com/Anhedonie-69/rpg-back)

## Fonctionnalités

- Inscription, connexion et routes protégées
- Profil, options et choix de la sauvegarde
- Interface en français et en anglais
- Administration des actualités
- Jeu intégré avec Phaser

## Technologies

React 19, Vite, Redux Toolkit, React Router, Axios, i18next, Tailwind CSS, Phaser

## Installation

Prérequis : Node.js récent et l’API [rpg-back](https://github.com/Anhedonie-69/rpg-back) lancée sur `https://localhost:8000`.

```bash
git clone https://github.com/Anhedonie-69/rpg-front.git
cd rpg-front
npm install
npm run dev
```

Ouvrir l’adresse affichée par Vite.