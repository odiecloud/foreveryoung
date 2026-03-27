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
    field: 'region_id',
    references: {
      model: Region,
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  countryCode: {
    type: DataTypes.STRING(2),
    field: 'country_code',
    unique: true
  },
  slug: {
    type: DataTypes.STRING(100),
    unique: true
  },
  imageUrl: {
    type: DataTypes.STRING(255),
    field: 'image_url'
  },
  tourismDescription: {
    type: DataTypes.TEXT,
    field: 'tourism_description'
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
  }
}, {
  tableName: 'countries',
  timestamps: false,
  underscored: true
})

Country.belongsTo(Region, { foreignKey: 'regionId' })

export default Country
