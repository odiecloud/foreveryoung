import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'
import Country from './Country.js'

const Tour = sequelize.define('Tour', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(255),
    unique: true
  },
  description: {
    type: DataTypes.TEXT
  },
  longDescription: {
    type: DataTypes.TEXT,
    field: 'long_description'
  },
  destination: {
    type: DataTypes.STRING(255)
  },
  destinationCountry: {
    type: DataTypes.STRING(100),
    field: 'destination_country'
  },
  countryId: {
    type: DataTypes.INTEGER,
    field: 'country_id'
  },
  regionId: {
    type: DataTypes.INTEGER,
    field: 'region_id'
  },
  category: {
    type: DataTypes.ENUM('motorcoach tours', 'rail tours', 'cruises tours', 'city_break tours', 'agro tours', 'adventure tours', 'sports tours', 'cultural tours', 'conference tours'),
    defaultValue: 'cultural tours'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  basePrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'base_price',
    defaultValue: 0
  },
  duration: {
    type: DataTypes.STRING(50)
  },
  durationDays: {
    type: DataTypes.INTEGER,
    field: 'duration_days'
  },
  maxParticipants: {
    type: DataTypes.INTEGER,
    field: 'max_participants',
    defaultValue: 20
  },
  minParticipants: {
    type: DataTypes.INTEGER,
    field: 'min_participants',
    defaultValue: 2
  },
  minAge: {
    type: DataTypes.INTEGER,
    field: 'min_age',
    defaultValue: 0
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
  itinerary: {
    type: DataTypes.JSON,
    defaultValue: null
  },
  includedServices: {
    type: DataTypes.TEXT,
    field: 'included_services'
  },
  excludedServices: {
    type: DataTypes.TEXT,
    field: 'excluded_services'
  },
  highlights: {
    type: DataTypes.JSON,
    defaultValue: null
  },
  difficultyLevel: {
    type: DataTypes.ENUM('easy', 'moderate', 'challenging', 'extreme'),
    field: 'difficulty_level',
    defaultValue: 'moderate'
  },
  bestTimeToVisit: {
    type: DataTypes.STRING(100),
    field: 'best_time_to_visit'
  },
  tourType: {
    type: DataTypes.ENUM('group', 'private', 'custom'),
    field: 'tour_type',
    defaultValue: 'group'
  },
  featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'draft'),
    defaultValue: 'active'
  },
  bookingCount: {
    type: DataTypes.INTEGER,
    field: 'booking_count',
    defaultValue: 0
  },
  averageRating: {
    type: DataTypes.DECIMAL(3, 2),
    field: 'average_rating',
    defaultValue: 0
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    field: 'review_count',
    defaultValue: 0
  },
  popularityScore: {
    type: DataTypes.INTEGER,
    field: 'popularity_score',
    defaultValue: 0
  },
  createdBy: {
    type: DataTypes.INTEGER,
    field: 'created_by'
  },
}, {
  tableName: 'tours',
  timestamps: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
})

export default Tour
