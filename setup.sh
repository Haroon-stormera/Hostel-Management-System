#!/bin/bash

# Hostel Management System - Quick Setup Script
# This script sets up the development environment

set -e

echo "🏨 Hostel Management System - Setup Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
check_prerequisites() {
    echo "📋 Checking prerequisites..."
    
    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js not found. Please install Node.js v16+${NC}"
        exit 1
    fi
    
    if ! command -v psql &> /dev/null; then
        echo -e "${RED}❌ PostgreSQL not found. Please install PostgreSQL v12+${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✓ Node.js $(node --version)${NC}"
    echo -e "${GREEN}✓ PostgreSQL $(psql --version)${NC}"
    echo ""
}

# Create .env files
setup_env_files() {
    echo "🔧 Setting up environment files..."
    
    if [ ! -f "backend/.env" ]; then
        cp backend/.env.example backend/.env
        echo -e "${GREEN}✓ Created backend/.env${NC}"
    else
        echo -e "${YELLOW}⚠ backend/.env already exists${NC}"
    fi
    
    if [ ! -f "frontend/.env.local" ]; then
        echo "VITE_API_URL=http://localhost:5000/api" > frontend/.env.local
        echo -e "${GREEN}✓ Created frontend/.env.local${NC}"
    else
        echo -e "${YELLOW}⚠ frontend/.env.local already exists${NC}"
    fi
    
    echo ""
}

# Install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    
    cd backend
    echo "Installing backend dependencies..."
    npm install --silent
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
    cd ..
    
    cd frontend
    echo "Installing frontend dependencies..."
    npm install --silent
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
    cd ..
    
    echo ""
}

# Setup database
setup_database() {
    echo "🗄️ Setting up database..."
    
    read -p "Enter PostgreSQL password (default: password): " DB_PASSWORD
    DB_PASSWORD=${DB_PASSWORD:-password}
    
    echo "Creating database..."
    PGPASSWORD=$DB_PASSWORD psql -U postgres -h localhost -c "CREATE DATABASE hostel_management;" 2>/dev/null || echo -e "${YELLOW}⚠ Database might already exist${NC}"
    
    echo "Loading schema..."
    PGPASSWORD=$DB_PASSWORD psql -U postgres -h localhost -d hostel_management -f backend/src/database/schema.sql > /dev/null 2>&1
    
    echo -e "${GREEN}✓ Database setup complete${NC}"
    echo ""
}

# Display next steps
next_steps() {
    echo "✅ Setup complete!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Update backend/.env with your database password if needed"
    echo "2. Start the backend: cd backend && npm run dev"
    echo "3. In another terminal, start frontend: cd frontend && npm run dev"
    echo "4. Open http://localhost:3000 in your browser"
    echo ""
    echo "📚 Documentation:"
    echo "   - Setup Guide: SETUP_GUIDE.md"
    echo "   - API Docs: API_DOCUMENTATION.md"
    echo "   - Project Structure: PROJECT_STRUCTURE.md"
    echo ""
}

# Main execution
main() {
    check_prerequisites
    setup_env_files
    install_dependencies
    
    read -p "Setup database now? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        setup_database
    fi
    
    next_steps
}

main
