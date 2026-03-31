import express from 'express'
import Country from '../models/Country.js'
import Region from '../models/Region.js'
import Tour from '../models/Tour.js'

const router = express.Router()

// Get featured countries
router.get('/featured', async (req, res) => {
  try {
    const countries = await Country.findAll({
      where: { featured: true, status: 'active' },
      attributes: ['id', 'name', 'slug', 'countryCode', 'imageUrl', 'heroImage', 'touristicDescription', 'featured', 'status'],
      order: [['name', 'ASC']],
      limit: 8
    })
    res.json({
      success: true,
      count: countries.length,
      data: countries
    })
  } catch (error) {
    console.error('Featured countries error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get all countries with tour count
router.get('/', async (req, res) => {
  try {
    const countries = await Country.findAll({
      where: { status: 'active' },
      attributes: ['id', 'name', 'slug', 'countryCode', 'imageUrl', 'heroImage', 'touristicDescription', 'featured', 'status'],
      order: [['name', 'ASC']]
    })
    res.json({
      success: true,
      count: countries.length,
      data: countries
    })
  } catch (error) {
    console.error('Countries error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get country by ID with tours
router.get('/:id', async (req, res) => {
  try {
    const country = await Country.findByPk(req.params.id, {
      include: [
        { 
          model: Region,
          attributes: ['id', 'name', 'slug']
        },
        { 
          model: Tour,
          where: { status: 'active' },
          attributes: ['id', 'name', 'slug', 'description', 'imageUrl', 'coverImage', 'price', 'durationDays', 'featured'],
          required: false
        }
      ]
    })
    
    if (!country) {
      return res.status(404).json({ error: 'Country not found' })
    }
    res.json({
      success: true,
      data: country
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
