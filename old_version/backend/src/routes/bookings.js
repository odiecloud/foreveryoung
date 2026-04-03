import express from 'express'
import Booking from '../models/Booking.js'
import User from '../models/User.js'
import Tour from '../models/Tour.js'
import TourSchedule from '../models/TourSchedule.js'
import Country from '../models/Country.js'
import { authenticate } from '../middleware/auth.js'
import { Op } from 'sequelize'

const router = express.Router()

// Create a booking (authenticated)
router.post('/', authenticate, async (req, res) => {
  try {
    const { tourId, scheduleId, bookingDate, numPassengers } = req.body
    const userId = req.user.id

    // Validation
    if (!tourId || !scheduleId) {
      return res.status(400).json({ error: 'Tour and schedule are required' })
    }

    // Check schedule availability
    const schedule = await TourSchedule.findByPk(scheduleId)
    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' })
    }

    // Count already booked slots
    const bookedSlots = await Booking.count({
      where: {
        scheduleId,
        status: { [Op.ne]: 'cancelled' }
      }
    })

    const requiredSlots = numPassengers || 1
    if (bookedSlots + requiredSlots > schedule.availableSlots) {
      return res.status(400).json({ 
        error: 'Not enough slots available',
        availableSlots: schedule.availableSlots - bookedSlots
      })
    }

    const booking = await Booking.create({
      userId,
      tourId,
      scheduleId,
      bookingDate: bookingDate || new Date(),
      status: 'pending'
    })

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user's bookings (authenticated)
router.get('/', authenticate, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { 
          model: Tour, 
          as: 'tour',
          include: [{ model: Country, as: 'country' }] 
        },
        { 
          model: TourSchedule, 
          as: 'schedule'
        }
      ],
      order: [['createdAt', 'DESC']]
    })
    
    res.json({
      success: true,
      count: bookings.length,
      bookings
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get booking by ID (authenticated - user can only see their own)
router.get('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: { exclude: ['password'] } },
        { model: Tour, as: 'tour' },
        { model: TourSchedule, as: 'schedule' }
      ]
    })
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check if user owns this booking
    if (booking.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access forbidden' })
    }

    res.json({
      success: true,
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update booking status (authenticated - admin or user)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { status } = req.body
    const booking = await Booking.findByPk(req.params.id)
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check authorization
    if (booking.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access forbidden' })
    }

    await booking.update({ status })
    
    res.json({ 
      success: true,
      message: 'Booking updated successfully', 
      booking 
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Cancel booking (authenticated)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id)
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check authorization
    if (booking.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access forbidden' })
    }

    await booking.update({ status: 'cancelled' })
    
    res.json({ 
      success: true,
      message: 'Booking cancelled successfully' 
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get all bookings (admin only)
router.get('/admin/all', authenticate, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access forbidden - admin only' })
    }

    const bookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: { exclude: ['password'] } },
        { model: Tour, as: 'tour' },
        { model: TourSchedule, as: 'schedule' }
      ],
      order: [['createdAt', 'DESC']],
      limit: 100
    })
    
    res.json({
      success: true,
      count: bookings.length,
      bookings
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
