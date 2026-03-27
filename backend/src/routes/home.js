import express from 'express'
import Tour from '../models/Tour.js'
import Country from '../models/Country.js'
import Region from '../models/Region.js'
import User from '../models/User.js'
import Booking from '../models/Booking.js'
import TourSchedule from '../models/TourSchedule.js'
import { Op } from 'sequelize'

const router = express.Router()

// Get home page data (featured tours, destinations, statistics)
router.get('/', async (req, res) => {
  try {
    // Get featured tours (6 limit)
    const featuredTours = await Tour.findAll({
      where: { featured: true, status: 'active' },
      include: [
        { 
          model: Country, 
          as: 'country',
          include: [{ model: Region, as: 'region' }] 
        }
      ],
      limit: 6,
      order: [['createdAt', 'DESC']]
    })

    // Get featured destinations (8 limit) with tour count
    const featuredDestinations = await Country.findAll({
      where: { featured: true, status: 'active' },
      include: [
        { 
          model: Region, 
          as: 'region'
        },
        {
          model: Tour,
          as: 'tours',
          where: { status: 'active' },
          required: false,
          attributes: []
        }
      ],
      attributes: {
        include: [
          [
            // Count tours for each country
            (sequelize) => sequelize.where(
              sequelize.fn('COUNT', sequelize.col('tours.id')),
              '>=',
              0
            ),
            'tourCount'
          ]
        ]
      },
      limit: 8,
      order: [['name', 'ASC']],
      subQuery: false,
      group: ['Country.id', 'region.id']
    })

    // Get statistics
    const [totalUsers, totalTours, totalBookings, totalCountries, totalSchedules] = await Promise.all([
      User.count(),
      Tour.count({ where: { status: 'active' } }),
      Booking.count(),
      Country.count({ where: { status: 'active' } }),
      TourSchedule.count({ where: { status: 'active' } })
    ])

    // Get upcoming tours (within next 30 days)
    const upcomingTours = await TourSchedule.findAll({
      where: {
        status: 'active',
        scheduledDate: {
          [Op.between]: [new Date(), new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)]
        }
      },
      include: [
        {
          model: Tour,
          as: 'tour',
          include: [{ model: Country, as: 'country' }]
        }
      ],
      limit: 10,
      order: [['scheduledDate', 'ASC']]
    })

    res.json({
      success: true,
      data: {
        featuredTours,
        featuredDestinations,
        statistics: {
          totalUsers,
          totalTours,
          totalBookings,
          totalCountries,
          totalSchedules
        },
        upcomingTours
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
