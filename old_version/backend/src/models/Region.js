import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const Region = sequelize.define('Region', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  slug: {
    type: DataTypes.STRING(100),
    unique: true
  },
  description: {
    type: DataTypes.TEXT
  },
  heroImage: {
    type: DataTypes.STRING(500),
    field: 'hero_image'
  },
  aboutText: {
    type: DataTypes.TEXT,
    field: 'about_text'
  },
  tourismHighlights: {
    type: DataTypes.TEXT,
    field: 'tourism_highlights'
  },
  popularActivities: {
    type: DataTypes.TEXT,
    field: 'popular_activities'
  },
  bestTimeToVisit: {
    type: DataTypes.STRING(255),
    field: 'best_time_to_visit'
  },
  visaRequirements: {
    type: DataTypes.TEXT,
    field: 'visa_requirements'
  },
  currency: {
    type: DataTypes.STRING(50)
  },
  languagesSpoken: {
    type: DataTypes.TEXT,
    field: 'languages_spoken'
  },
  metaTitle: {
    type: DataTypes.STRING(255),
    field: 'meta_title'
  },
  metaDescription: {
    type: DataTypes.TEXT,
    field: 'meta_description'
  },
  imageUrl: {
    type: DataTypes.STRING(500),
    field: 'image_url'
  },
  featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: 'active'
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at'
  },
  updatedAt: {
    type: DataTypes.DATE,
    field: 'updated_at'
  }
}, {
  tableName: 'regions',
  timestamps: false,
  underscored: true
})

export default Region
