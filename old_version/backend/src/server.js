import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import sequelize from './config/database.js'
import * as models from './models/index.js'
import authRoutes from './routes/auth.js'
import homeRoutes from './routes/home.js'
import tourRoutes from './routes/tours.js'
import userRoutes from './routes/users.js'
import bookingRoutes from './routes/bookings.js'
import countryRoutes from './routes/countries.js'
import regionRoutes from './routes/regions.js'
import blogRoutes from './routes/blogs.js'
import adminRoutes from './routes/admin.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/home', homeRoutes)
app.use('/api/tours', tourRoutes)
app.use('/api/users', userRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/countries', countryRoutes)
app.use('/api/regions', regionRoutes)
app.use('/api/blogs', blogRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// Connect to database and start server
sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully')
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch(err => {
    console.error('Database connection failed:', err)
    process.exit(1)
  })

export default app
