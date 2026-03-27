import express from 'express'
import Region from '../models/Region.js'
import Country from '../models/Country.js'
import Tour from '../models/Tour.js'

const router = express.Router()

// Get all regions with country and tour counts
router.get('/', async (req, res) => {
  try {
    const regions = await Region.findAll({
      where: { status: 'active' },
      order: [['name', 'ASC']]
    })
    res.json(regions)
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
        include: [{
          model: Tour,
          where: { status: 'active' },
          required: false
        }]
      }]
    })
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' })
    }
    res.json(region)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
