import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'
import Country from './Country.js'

const Tour = sequelize.define('Tour', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  countryId: {
    type: DataTypes.INTEGER,
    field: 'country_id',
    references: {
      model: Country,
      key: 'id'
    }
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  imageUrl: {
    type: DataTypes.STRING(255),
    field: 'image_url'
  },
  durationDays: {
    type: DataTypes.INTEGER,
    field: 'duration_days'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2)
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
  tableName: 'tours',
  timestamps: true,
  underscored: true
})

Tour.belongsTo(Country, { foreignKey: 'countryId' })

export default Tour
