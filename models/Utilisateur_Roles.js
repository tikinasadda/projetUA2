// Dans models/Utilisateur_Roles.js
import { DataTypes } from 'sequelize';
import connexion from '../config/connexion.js';

// Définition du modèle (table) 'Utilisateur_Roles'
const Utilisateur_Roles = connexion.define('Utilisateur_Roles', {
  // Cette table n'a pas de champs propres.
  // Ses seules colonnes seront les clés étrangères
  // 'utilisateurId' et 'roleId', qui seront créées
  // automatiquement par les relations.
}, {
  timestamps: false
});

export default Utilisateur_Roles;