# GitHub Repository Setup - Windows PowerShell

Write-Host "🚀 Setting up GitHub repository..." -ForegroundColor Green

# Initialize git repository
git init

# Add all files
Write-Host "📦 Adding files to git..." -ForegroundColor Yellow
git add .

# Create initial commit
Write-Host "💾 Creating initial commit..." -ForegroundColor Yellow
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

Write-Host "✅ Git repository initialized!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Create a new repository on GitHub (https://github.com/new)"
Write-Host "2. Copy the repository URL"
Write-Host "3. Run these commands (replace YOUR_GITHUB_URL):"
Write-Host ""
Write-Host "   git remote add origin YOUR_GITHUB_URL" -ForegroundColor Yellow
Write-Host "   git branch -M main" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "🎉 Then you're ready to submit!" -ForegroundColor Green
