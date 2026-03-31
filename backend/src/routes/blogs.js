import express from 'express'
import { BlogPost, BlogCategory, sequelize } from '../models/index.js'
import { Op } from 'sequelize'

const router = express.Router()

// GET all blog posts with pagination
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10
    const page = parseInt(req.query.page) || 1
    const offset = (page - 1) * limit
    const category = req.query.category
    const search = req.query.search

    let where = { status: 'published' }
    
    if (category) {
      where.category_id = category
    }

    if (search) {
      where = {
        ...where,
        [Op.or]: [
          sequelize.where(sequelize.fn('LOWER', sequelize.col('title')), 'LIKE', `%${search.toLowerCase()}%`),
          sequelize.where(sequelize.fn('LOWER', sequelize.col('excerpt')), 'LIKE', `%${search.toLowerCase()}%`),
          sequelize.where(sequelize.fn('LOWER', sequelize.col('content')), 'LIKE', `%${search.toLowerCase()}%`)
        ]
      }
    }

    const { count, rows } = await BlogPost.findAndCountAll({
      where,
      include: [
        {
          model: BlogCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug', 'color']
        }
      ],
      order: [['published_at', 'DESC']],
      limit,
      offset,
      attributes: ['id', 'title', 'slug', 'excerpt', 'featured_image', 'author_name', 'author_avatar', 'featured', 'views', 'likes', 'rating', 'published_at', 'created_at']
    })

    res.json({
      success: true,
      count: rows.length,
      total: count,
      page,
      pages: Math.ceil(count / limit),
      data: rows
    })
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    res.status(500).json({ success: false, message: error.message })
  }
})

// GET featured blog posts
router.get('/featured', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6

    const posts = await BlogPost.findAll({
      where: { 
        status: 'published',
        featured: true 
      },
      include: [
        {
          model: BlogCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug', 'color']
        }
      ],
      order: [['published_at', 'DESC']],
      limit,
      attributes: ['id', 'title', 'slug', 'excerpt', 'featured_image', 'author_name', 'author_avatar', 'featured', 'views', 'likes', 'rating', 'published_at', 'created_at']
    })

    res.json({
      success: true,
      count: posts.length,
      data: posts
    })
  } catch (error) {
    console.error('Error fetching featured blog posts:', error)
    res.status(500).json({ success: false, message: error.message })
  }
})

// GET single blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({
      where: { 
        slug: req.params.slug,
        status: 'published'
      },
      include: [
        {
          model: BlogCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug', 'color']
        }
      ]
    })

    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' })
    }

    // Increment views
    post.views = (post.views || 0) + 1
    await post.save()

    res.json({
      success: true,
      data: post
    })
  } catch (error) {
    console.error('Error fetching blog post:', error)
    res.status(500).json({ success: false, message: error.message })
  }
})

// GET all blog categories
router.get('/categories/all', async (req, res) => {
  try {
    const categories = await BlogCategory.findAll({
      where: { status: 'active' },
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'slug', 'description', 'color', 'status']
    })

    res.json({
      success: true,
      count: categories.length,
      data: categories
    })
  } catch (error) {
    console.error('Error fetching blog categories:', error)
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
