#!/bin/bash

# Physics Lab Next.js + TypeScript - Setup and Run Script
# This script installs all dependencies and starts the development server

set -e  # Exit on error

echo "🚀 Physics Lab - Setup and Run"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the project root directory."
    exit 1
fi

# Clean up previous installations (optional but recommended)
echo ""
echo "🧹 Cleaning up..."
if [ -d "node_modules" ]; then
    echo "   Removing node_modules..."
    rm -rf node_modules
fi

if [ -d ".next" ]; then
    echo "   Clearing .next build cache..."
    rm -rf .next
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Build the project (optional but validates setup)
echo ""
echo "🔨 Building project..."
npm run build

# Start the development server
echo ""
echo "✅ Setup complete!"
echo ""
echo "🌐 Starting development server..."
echo "   The app will be available at: http://localhost:3000"
echo "   Press Ctrl+C to stop the server"
echo ""

npm run dev
