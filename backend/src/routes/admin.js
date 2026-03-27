import express from 'express'
import { authenticate, authorize } from '../middleware/auth.js'
import Tour from '../models/Tour.js'
import TourSchedule from '../models/TourSchedule.js'
import Country from '../models/Country.js'
import User from '../models/User.js'
import Booking from '../models/Booking.js'

const router = express.Router()

// Admin routes - all require authentication and admin role

// Create tour (admin only)
router.post('/tours', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { title, description, countryId, price, durationDays, featured, imageUrl, type } = req.body

    if (!title || !countryId || !price) {
      return res.status(400).json({ error: 'Title, country, and price are required' })
    }

    const tour = await Tour.create({
      title,
      description,
      countryId,
      price,
      durationDays,
      featured: featured || false,
      imageUrl,
      type,
      status: 'active'
    })

    res.status(201).json({
      success: true,
      message: 'Tour created successfully',
      tour
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update tour (admin only)
router.put('/tours/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id)
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' })
    }

    const { title, description, countryId, price, durationDays, featured, imageUrl, type, status } = req.body

    await tour.update({
      title: title || tour.title,
      description: description || tour.description,
      countryId: countryId || tour.countryId,
      price: price || tour.price,
      durationDays: durationDays || tour.durationDays,
      featured: featured !== undefined ? featured : tour.featured,
      imageUrl: imageUrl || tour.imageUrl,
      type: type || tour.type,
      status: status || tour.status
    })

    res.json({
      success: true,
      message: 'Tour updated successfully',
      tour
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete tour (admin only)
router.delete('/tours/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id)
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' })
    }

    await tour.update({ status: 'inactive' })

    res.json({
      success: true,
      message: 'Tour deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create tour schedule (admin only)
router.post('/schedules', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { tourId, scheduledDate, availableSlots } = req.body

    if (!tourId || !scheduledDate || !availableSlots) {
      return res.status(400).json({ error: 'Tour, date, and slots are required' })
    }

    const schedule = await TourSchedule.create({
      tourId,
      scheduledDate,
      availableSlots,
      status: 'active'
    })

    res.status(201).json({
      success: true,
      message: 'Schedule created successfully',
      schedule
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update tour schedule (admin only)
router.put('/schedules/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const schedule = await TourSchedule.findByPk(req.params.id)
    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' })
    }

    const { scheduledDate, availableSlots, status } = req.body

    await schedule.update({
      scheduledDate: scheduledDate || schedule.scheduledDate,
      availableSlots: availableSlots !== undefined ? availableSlots : schedule.availableSlots,
      status: status || schedule.status
    })

    res.json({
      success: true,
      message: 'Schedule updated successfully',
      schedule
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete schedule (admin only)
router.delete('/schedules/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const schedule = await TourSchedule.findByPk(req.params.id)
    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' })
    }

    await schedule.update({ status: 'inactive' })

    res.json({
      success: true,
      message: 'Schedule deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get statistics (admin only)
router.get('/statistics', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.count(),
      activeUsers: await User.count({ where: { status: 'active' } }),
      totalTours: await Tour.count(),
      activeTours: await Tour.count({ where: { status: 'active' } }),
      totalBookings: await Booking.count(),
      pendingBookings: await Booking.count({ where: { status: 'pending' } }),
      confirmedBookings: await Booking.count({ where: { status: 'confirmed' } }),
      totalSchedules: await TourSchedule.count(),
      activeSchedules: await TourSchedule.count({ where: { status: 'active' } })
    }

    res.json({
      success: true,
      statistics: stats
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get all bookings (admin only)
router.get('/bookings', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: { exclude: ['password'] } },
        { model: Tour, as: 'tour', include: [{ model: Country, as: 'country' }] },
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

// Get all users (admin only)
router.get('/users', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    })

    res.json({
      success: true,
      count: users.length,
      users
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user details (admin only)
router.get('/users/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        { model: Booking, as: 'bookings' }
      ]
    })

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update user status (admin only)
router.put('/users/:id/status', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { status, role } = req.body
    const user = await User.findByPk(req.params.id)

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    await user.update({
      status: status || user.status,
      role: role || user.role
    })

    res.json({
      success: true,
      message: 'User updated successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        status: user.status
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
