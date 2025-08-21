#!/bin/bash

# ALGEOSYS Fleet - Deployment Script
echo "🚀 Starting ALGEOSYS Fleet deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Build output is in the 'dist' folder"
    echo ""
    echo "🌐 To deploy to Netlify:"
    echo "   1. Go to netlify.com"
    echo "   2. Drag and drop the 'dist' folder"
    echo "   3. Or use: netlify deploy --prod --dir=dist"
    echo ""
    echo "🚀 To deploy to Vercel:"
    echo "   1. Install Vercel CLI: npm i -g vercel"
    echo "   2. Run: vercel"
    echo ""
    echo "📱 Your site is ready for deployment!"
else
    echo "❌ Build failed. Please check the error messages above."
    exit 1
fi
