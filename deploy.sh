#!/bin/bash

# MMM Yoga Website - Git Push Script

echo "🕉️  Deploying MMM Yoga Website..."

# Initialize git if needed
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
fi

# Add all files
echo "📝 Adding files..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Complete MMM yoga website - 20 asanas, 8 pranayamas, FAQ section, enhanced logo"

# Create main branch
echo "🌿 Setting up main branch..."
git branch -M main

# Check if remote exists
if git remote | grep -q origin; then
    echo "✅ Remote 'origin' already exists"
else
    echo "⚠️  Please add your GitHub repository URL:"
    echo "Run: git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo "Then run: git push -u origin main"
    exit 1
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin main

echo "✨ Done! Your website is now on GitHub!"
