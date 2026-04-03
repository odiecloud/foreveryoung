import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'
import User from './User.js'
import Tour from './Tour.js'
import TourSchedule from './TourSchedule.js'

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    field: 'user_id',
    references: {
      model: User,
      key: 'id'
    }
  },
  tourId: {
    type: DataTypes.INTEGER,
    field: 'tour_id',
    references: {
      model: Tour,
      key: 'id'
    }
  },
  scheduleId: {
    type: DataTypes.INTEGER,
    field: 'schedule_id',
    references: {
      model: TourSchedule,
      key: 'id'
    },
    allowNull: true
  },
  bookingDate: {
    type: DataTypes.DATE,
    field: 'booking_date'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'),
    defaultValue: 'pending'
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at'
  }
}, {
  tableName: 'bookings',
  timestamps: false,
  underscored: true
})

Booking.belongsTo(User, { foreignKey: 'userId' })
Booking.belongsTo(Tour, { foreignKey: 'tourId' })
Booking.belongsTo(TourSchedule, { foreignKey: 'scheduleId' })

export default Booking
