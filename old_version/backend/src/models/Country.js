import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'
import Region from './Region.js'

const Country = sequelize.define('Country', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  regionId: {
    type: DataTypes.INTEGER,
    field: 'region_id'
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
  countryCode: {
    type: DataTypes.STRING(3),
    field: 'country_code',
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
  touristicDescription: {
    type: DataTypes.TEXT,
    field: 'tourism_description'
  },
  tourismHighlights: {
    type: DataTypes.TEXT,
    field: 'tourism_highlights'
  },
  popularDestinations: {
    type: DataTypes.TEXT,
    field: 'popular_destinations'
  },
  imageUrl: {
    type: DataTypes.STRING(500),
    field: 'image_url'
  },
  coverImage: {
    type: DataTypes.STRING(500),
    field: 'cover_image'
  },
  gallery: {
    type: DataTypes.JSON,
    defaultValue: null
  },
  highlights: {
    type: DataTypes.JSON,
    defaultValue: null
  },
  bestTimeToVisit: {
    type: DataTypes.STRING(200),
    field: 'best_time_to_visit'
  },
  currency: {
    type: DataTypes.STRING(50)
  },
  languagesSpoken: {
    type: DataTypes.TEXT,
    field: 'languages_spoken'
  },
  capital: {
    type: DataTypes.STRING(100)
  },
  population: {
    type: DataTypes.STRING(50)
  },
  area: {
    type: DataTypes.STRING(50)
  },
  timezone: {
    type: DataTypes.STRING(100)
  },
  callingCode: {
    type: DataTypes.STRING(20),
    field: 'calling_code'
  },
  visaRequirements: {
    type: DataTypes.TEXT,
    field: 'visa_requirements'
  },
  climateInfo: {
    type: DataTypes.TEXT,
    field: 'climate_info'
  },
  safetyInfo: {
    type: DataTypes.TEXT,
    field: 'safety_info'
  },
  healthRequirements: {
    type: DataTypes.TEXT,
    field: 'health_requirements'
  },
  attractions: {
    type: DataTypes.TEXT
  },
  activities: {
    type: DataTypes.TEXT
  },
  accommodationInfo: {
    type: DataTypes.TEXT,
    field: 'accommodation_info'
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
  tableName: 'countries',
  timestamps: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
})

Country.belongsTo(Region, { foreignKey: 'regionId' })

export default Country
