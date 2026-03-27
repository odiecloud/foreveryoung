import sequelize from '../config/database.js'
import User from './User.js'
import Region from './Region.js'
import Country from './Country.js'
import Tour from './Tour.js'
import TourSchedule from './TourSchedule.js'
import Booking from './Booking.js'

// Setup associations
// Region associations
Region.hasMany(Country, { foreignKey: 'regionId', as: 'countries' })

// Country associations
Country.belongsTo(Region, { foreignKey: 'regionId', as: 'region' })
Country.hasMany(Tour, { foreignKey: 'countryId', as: 'tours' })

// Tour associations
Tour.belongsTo(Country, { foreignKey: 'countryId', as: 'country' })
Tour.hasMany(TourSchedule, { foreignKey: 'tourId', as: 'schedules' })
Tour.hasMany(Booking, { foreignKey: 'tourId', as: 'bookings' })

// TourSchedule associations
TourSchedule.belongsTo(Tour, { foreignKey: 'tourId', as: 'tour' })
TourSchedule.hasMany(Booking, { foreignKey: 'scheduleId', as: 'bookings' })

// Booking associations
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' })
Booking.belongsTo(Tour, { foreignKey: 'tourId', as: 'tour' })
Booking.belongsTo(TourSchedule, { foreignKey: 'scheduleId', as: 'schedule' })

// User associations
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' })

export {
  sequelize,
  User,
  Region,
  Country,
  Tour,
  TourSchedule,
  Booking
}
