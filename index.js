// Dans index.js
import express from 'express';
import connexion from './config/connexion.js';

// --- IMPORTER LES MODÈLES ---
import Role from './models/Role.js';
import Plateforme from './models/Plateforme.js';
import Utilisateur from './models/Utilisateur.js';
import Jeu from './models/Jeu.js';
import Inventaire from './models/Inventaire.js';
import Utilisateur_Roles from './models/Utilisateur_Roles.js';
// -----------------------------

const app = express();
const PORT = 5000;

// Tester la connexion à la base de données
try {
  await connexion.authenticate();
  console.log('Connexion à la base de données MySQL réussie !');
} catch (error) {
  console.error('Impossible de se connecter à la base de données:', error);
}

// --- DÉFINIR LES RELATIONS ---
console.log("Définition des associations...");

// Relation 1:N (Un-à-Plusieurs) entre Utilisateur et Inventaire
Utilisateur.hasMany(Inventaire, { foreignKey: 'utilisateurId' });
Inventaire.belongsTo(Utilisateur, { foreignKey: 'utilisateurId' });

// Relation 1:N entre Jeu et Inventaire
Jeu.hasMany(Inventaire, { foreignKey: 'jeuId' });
Inventaire.belongsTo(Jeu, { foreignKey: 'jeuId' });

// Relation 1:N entre Plateforme et Inventaire
Plateforme.hasMany(Inventaire, { foreignKey: 'plateformeId' });
Inventaire.belongsTo(Plateforme, { foreignKey: 'plateformeId' });

// Relation N:N (Plusieurs-à-Plusieurs) entre Utilisateur et Role
Utilisateur.belongsToMany(Role, { 
  through: Utilisateur_Roles, // "through" (à travers) la table de jointure
  foreignKey: 'utilisateurId' 
});
Role.belongsToMany(Utilisateur, { 
  through: Utilisateur_Roles,
  foreignKey: 'roleId' 
});

console.log("Associations définies !");
// ---------------------------------

// Synchronisation des modèles avec la base de données
try {
  // { force: true } va supprimer les tables existantes et les recréer.
  await connexion.sync({ force: true });
  console.log("Base de données synchronisée (tables créées) !");
} catch (error) {
  console.error("Erreur lors de la synchronisation de la BDD:", error);
}

// Une route simple pour tester le serveur
app.get('/', (req, res) => {
  res.send('Serveur d inventaire de jeux vidéo est en ligne !');
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});