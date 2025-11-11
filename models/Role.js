// Dans models/Role.js
import { DataTypes } from 'sequelize';
import connexion from '../config/connexion.js'; // Importer notre connexion

// Définition du modèle (table) 'Role'
const Role = connexion.define('Role', {
  // Pas besoin de définir 'id', Sequelize le fait automatiquement
  nom: {
    type: DataTypes.STRING,
    allowNull: false // Le nom ne peut pas être vide
  }
}, {
  timestamps: false // Ne pas ajouter 'createdAt' et 'updatedAt'
});

export default Role;