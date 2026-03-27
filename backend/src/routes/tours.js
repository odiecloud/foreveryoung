import express from 'express'
import Tour from '../models/Tour.js'
import Country from '../models/Country.js'
import Region from '../models/Region.js'
import TourSchedule from '../models/TourSchedule.js'
import { Op } from 'sequelize'

const router = express.Router()

// Get all featured tours
router.get('/featured', async (req, res) => {
  try {
    const tours = await Tour.findAll({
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
    
    res.json({
      success: true,
      count: tours.length,
      tours
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get all tours with filtering
router.get('/', async (req, res) => {
  try {
    const { countryId, regionId, type, featured, limit = 50 } = req.query
    const where = { status: 'active' }
    
    if (featured === 'true') {
      where.featured = true
    }
    
    if (type) {
      where.type = type
    }

    let options = {
      where,
      include: [
        { 
          model: Country,
          as: 'country',
          include: [{ model: Region, as: 'region' }]
        }
      ],
      limit: Math.min(parseInt(limit), 100),
      order: [['createdAt', 'DESC']]
    }

    if (countryId) {
      options.where.countryId = countryId
    }

    if (regionId) {
      options.include[0].where = { regionId }
      options.include[0].required = true
    }

    const tours = await Tour.findAll(options)
    
    res.json({
      success: true,
      count: tours.length,
      tours
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get tour by ID
router.get('/:id', async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id, {
      include: [
        { 
          model: Country,
          as: 'country',
          include: [{ model: Region, as: 'region' }] 
        },
        { 
          model: TourSchedule,
          as: 'schedules',
          where: { status: 'active' },
          required: false,
          order: [['scheduledDate', 'ASC']]
        }
      ]
    })
    
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' })
    }
    
    res.json({
      success: true,
      tour
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get upcoming scheduled tours
router.get('/schedule/upcoming', async (req, res) => {
  try {
    const schedules = await TourSchedule.findAll({
      where: {
        status: 'active',
        scheduledDate: { [Op.gte]: new Date() }
      },
      include: [{ 
        model: Tour,
        as: 'tour',
        include: [{ model: Country, as: 'country' }] 
      }],
      order: [['scheduledDate', 'ASC']],
      limit: 8
    })
    
    res.json({
      success: true,
      count: schedules.length,
      schedules
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
