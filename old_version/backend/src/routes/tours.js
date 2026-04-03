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
      attributes: ['id', 'name', 'slug', 'description', 'imageUrl', 'coverImage', 'price', 'durationDays', 'category', 'featured', 'averageRating', 'reviewCount'],
      limit: 8,
      order: [['id', 'DESC']]
    })
    
    res.json({
      success: true,
      count: tours.length,
      data: tours
    })
  } catch (error) {
    console.error('Featured tours error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get all tours with filtering
router.get('/', async (req, res) => {
  try {
    const { countryId, category, limit = 50, page = 1, sort = 'latest' } = req.query
    const where = { status: 'active' }
    
    if (category) {
      where.category = category
    }
    
    if (countryId) {
      where.countryId = countryId
    }

    let orderBy = [['id', 'DESC']]
    if (sort === 'popularity') {
      orderBy = [['popularityScore', 'DESC']]
    } else if (sort === 'rating') {
      orderBy = [['averageRating', 'DESC']]
    } else if (sort === 'price-asc') {
      orderBy = [['price', 'ASC']]
    } else if (sort === 'price-desc') {
      orderBy = [['price', 'DESC']]
    }

    const pageNum = Math.max(1, parseInt(page) || 1)
    const pageSize = Math.min(100, Math.max(1, parseInt(limit) || 50))
    const offset = (pageNum - 1) * pageSize

    const { count, rows } = await Tour.findAndCountAll({
      where,
      attributes: ['id', 'name', 'slug', 'description', 'imageUrl', 'coverImage', 'price', 'durationDays', 'category', 'featured', 'averageRating', 'reviewCount'],
      limit: pageSize,
      offset: offset,
      order: orderBy
    })
    
    res.json({
      success: true,
      count: rows.length,
      total: count,
      page: pageNum,
      pages: Math.ceil(count / pageSize),
      data: rows
    })
  } catch (error) {
    console.error('Tours list error:', error)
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
          include: [{ 
            model: Region, 
            as: 'region'
          }] 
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
      data: tour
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
        include: [{ 
          model: Country, 
          as: 'country',
          attributes: ['id', 'name', 'slug']
        }] 
      }],
      order: [['scheduledDate', 'ASC']],
      limit: 8
    })
    
    res.json({
      success: true,
      count: schedules.length,
      data: schedules
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
 