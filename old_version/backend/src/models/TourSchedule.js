import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'
import Tour from './Tour.js'

const TourSchedule = sequelize.define('TourSchedule', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tourId: {
    type: DataTypes.INTEGER,
    field: 'tour_id',
    references: {
      model: Tour,
      key: 'id'
    }
  },
  scheduledDate: {
    type: DataTypes.DATE,
    field: 'scheduled_date'
  },
  availableSlots: {
    type: DataTypes.INTEGER,
    field: 'available_slots',
    defaultValue: 0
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
  tableName: 'tour_schedules',
  timestamps: false,
  underscored: true
})

TourSchedule.belongsTo(Tour, { foreignKey: 'tourId' })

export default TourSchedule
