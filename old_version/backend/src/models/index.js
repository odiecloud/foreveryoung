import sequelize from '../config/database.js'
import User from './User.js'
import Region from './Region.js'
import Country from './Country.js'
import Tour from './Tour.js'
import TourSchedule from './TourSchedule.js'
import Booking from './Booking.js'
import BlogPost from './BlogPost.js'
import BlogCategory from './BlogCategory.js'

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
User.hasMany(BlogPost, { foreignKey: 'user_id', as: 'posts' })

// BlogCategory associations
BlogCategory.hasMany(BlogPost, { foreignKey: 'category_id', as: 'posts' })

// BlogPost associations
BlogPost.belongsTo(BlogCategory, { foreignKey: 'category_id', as: 'category' })
BlogPost.belongsTo(Tour, { foreignKey: 'tour_id', as: 'tour' })
BlogPost.belongsTo(Country, { foreignKey: 'country_id', as: 'country' })
BlogPost.belongsTo(User, { foreignKey: 'user_id', as: 'user' })

export {
  sequelize,
  User,
  Region,
  Country,
  Tour,
  TourSchedule,
  Booking,
  BlogPost,
  BlogCategory
}
