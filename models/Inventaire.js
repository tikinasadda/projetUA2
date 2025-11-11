// Dans models/Inventaire.js
import { DataTypes } from 'sequelize';
import connexion from '../config/connexion.js';

// Définition du modèle (table) 'Inventaire'
const Inventaire = connexion.define('Inventaire', {
  statut: {
    type: DataTypes.STRING,
    allowNull: false,
    // On pourrait ajouter une valeur par défaut, ex: 'Possédé'
    // defaultValue: 'Possédé' 
  }
}, {
  timestamps: false
});

export default Inventaire;