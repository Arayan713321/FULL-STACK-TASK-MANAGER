#!/bin/bash

# GitHub Repository Setup Script
# Run this script to initialize git and prepare for GitHub push

echo "🚀 Setting up GitHub repository..."

# Initialize git repository
git init

# Create .gitignore if it doesn't exist (it should already exist)
# The existing .gitignore files in backend and frontend will be respected

# Add all files
echo "📦 Adding files to git..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Full-stack Task Manager application

Features:
- React.js frontend with TailwindCSS
- Node.js/Express backend
- MongoDB database integration
- JWT authentication
- CRUD operations for tasks
- Search and filter functionality
- Responsive design with dark mode
- Comprehensive documentation"

echo "✅ Git repository initialized!"
echo ""
echo "📝 Next steps:"
echo "1. Create a new repository on GitHub (https://github.com/new)"
echo "2. Copy the repository URL"
echo "3. Run these commands (replace YOUR_GITHUB_URL):"
echo ""
echo "   git remote add origin YOUR_GITHUB_URL"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "🎉 Then you're ready to submit!"
