import express from 'express'
import Country from '../models/Country.js'
import Region from '../models/Region.js'
import Tour from '../models/Tour.js'

const router = express.Router()

// Get all countries with tour count
router.get('/', async (req, res) => {
  try {
    const countries = await Country.findAll({
      where: { status: 'active' },
      include: [{
        model: Region,
        attributes: ['name']
      }],
      order: [['name', 'ASC']]
    })
    res.json(countries)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get featured countries
router.get('/featured', async (req, res) => {
  try {
    const countries = await Country.findAll({
      where: { featured: true, status: 'active' },
      include: [{ model: Region }],
      order: [['name', 'ASC']],
      limit: 8
    })
    res.json(countries)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get country by ID with tours
router.get('/:id', async (req, res) => {
  try {
    const country = await Country.findByPk(req.params.id, {
      include: [
        { model: Region },
        { 
          model: Tour,
          where: { status: 'active' },
          required: false
        }
      ]
    })
    
    if (!country) {
      return res.status(404).json({ error: 'Country not found' })
    }
    res.json(country)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
