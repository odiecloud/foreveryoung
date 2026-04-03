import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const BlogPost = sequelize.define('BlogPost', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  excerpt: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  content: {
    type: DataTypes.TEXT('long'),
    allowNull: false
  },
  featured_image: {
    type: DataTypes.STRING(500),
    allowNull: true,
    field: 'featured_image'
  },
  gallery: {
    type: DataTypes.JSON,
    allowNull: true
  },
  author_name: {
    type: DataTypes.STRING(100),
    allowNull: true,
    field: 'author_name'
  },
  author_email: {
    type: DataTypes.STRING(150),
    allowNull: true,
    field: 'author_email'
  },
  author_avatar: {
    type: DataTypes.STRING(500),
    allowNull: true,
    field: 'author_avatar'
  },
  user_id: {
    type: DataTypes.INTEGER,
    field: 'user_id',
    allowNull: true
  },
  category_id: {
    type: DataTypes.INTEGER,
    field: 'category_id',
    allowNull: true
  },
  tour_id: {
    type: DataTypes.INTEGER,
    field: 'tour_id',
    allowNull: true
  },
  country_id: {
    type: DataTypes.INTEGER,
    field: 'country_id',
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('draft', 'pending', 'published', 'rejected'),
    defaultValue: 'pending'
  },
  featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  likes: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    defaultValue: 0.0
  },
  trip_date: {
    type: DataTypes.DATE,
    field: 'trip_date',
    allowNull: true
  },
  published_at: {
    type: DataTypes.DATE,
    field: 'published_at',
    allowNull: true
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at',
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    field: 'updated_at',
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'blog_posts',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
})

export default BlogPost
