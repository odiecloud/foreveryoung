#!/bin/bash

# Forever Young Tours - Complete Installation Script
# This script sets up both frontend and backend for local development

set -e

echo "🚀 Forever Young Tours - Complete Setup Script"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Backend dependencies installed"
else
    echo "✅ Backend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Created .env file - Please update with your MySQL credentials"
fi

echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Frontend dependencies installed"
else
    echo "✅ Frontend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created .env file"
fi

echo ""
echo "=================================================="
echo "✅ Setup Complete!"
echo ""
echo "📝 Next steps:"
echo "  1. Update backend/.env with your MySQL credentials"
echo "  2. Create MySQL database:"
echo "     mysql -u root -p"
echo "     CREATE DATABASE fytnew CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
echo ""
echo "🚀 To start development:"
echo "  Terminal 1: cd backend && npm run dev"
echo "  Terminal 2: cd frontend && npm run dev"
echo ""
echo "🌐 Access at:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo "=================================================="
