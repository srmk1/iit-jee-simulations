#!/bin/bash

# Physics Lab Next.js + TypeScript - Restart Server Script
# This script kills the current dev server and starts a new one

echo "🔄 Physics Lab - Restart Server"
echo "================================"

# Kill any existing Next.js dev server on port 3000
echo "🛑 Stopping current server..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "   (No server running on port 3000)"

# Optional: Clear the build cache for a clean restart
echo "🧹 Clearing build cache..."
rm -rf .next

# Start the development server
echo ""
echo "✅ Starting development server..."
echo "   The app will be available at: http://localhost:3000"
echo "   Press Ctrl+C to stop the server"
echo ""

npm run dev
