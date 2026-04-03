import express from 'express'
import Region from '../models/Region.js'
import Country from '../models/Country.js'
import Tour from '../models/Tour.js'

const router = express.Router()

// Get featured regions
router.get('/featured', async (req, res) => {
  try {
    const regions = await Region.findAll({
      where: { status: 'active', featured: true },
      attributes: ['id', 'name', 'slug', 'description', 'heroImage', 'imageUrl', 'featured'],
      order: [['name', 'ASC']],
      limit: 6
    })
    res.json({
      success: true,
      count: regions.length,
      data: regions
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get all regions
router.get('/', async (req, res) => {
  try {
    const regions = await Region.findAll({
      where: { status: 'active' },
      attributes: ['id', 'name', 'slug', 'description', 'heroImage', 'imageUrl', 'featured', 'tourismHighlights'],
      order: [['name', 'ASC']]
    })
    res.json({
      success: true,
      count: regions.length,
      data: regions
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get region by ID with countries
router.get('/:id', async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id, {
      include: [{
        model: Country,
        where: { status: 'active' },
        required: false,
        attributes: ['id', 'name', 'slug', 'imageUrl', 'tourismDescription', 'featured'],
        include: [{
          model: Tour,
          where: { status: 'active' },
          required: false,
          attributes: ['id', 'name', 'slug', 'imageUrl', 'price', 'durationDays', 'featured']
        }]
      }]
    })
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' })
    }
    res.json({
      success: true,
      data: region
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
