#!/bin/bash

# Script to push the image resizer app to GitHub
# Make sure you've created the repository on GitHub first!

echo "🚀 Setting up GitHub repository for Image Resizer App"
echo ""

# Check if git remote is already set
if git remote get-url origin > /dev/null 2>&1; then
    echo "✅ Remote origin already configured"
    echo "Current remote URL: $(git remote get-url origin)"
else
    echo "❌ No remote origin configured"
    echo ""
    echo "Please create a repository on GitHub first, then run:"
    echo "git remote add origin https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git"
    echo ""
    echo "Replace YOUR_USERNAME with your GitHub username"
    echo "Replace REPOSITORY_NAME with your repository name"
    exit 1
fi

echo ""
echo "📝 Renaming branch to 'main'..."
git branch -M main

echo ""
echo "📤 Pushing code to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Success! Your code has been pushed to GitHub"
    echo ""
    echo "🌐 Your repository should be available at:"
    echo "https://github.com/$(git remote get-url origin | sed 's/.*github\.com[:/]\([^/]*\)\/\([^.]*\).*/\1\/\2/')"
    echo ""
    echo "💡 To enable GitHub Pages (make your app live on the web):"
    echo "1. Go to your repository on GitHub"
    echo "2. Click 'Settings' tab"
    echo "3. Scroll to 'Pages' section"
    echo "4. Select 'Deploy from a branch'"
    echo "5. Choose 'main' branch and '/' folder"
    echo "6. Click 'Save'"
else
    echo ""
    echo "❌ Error pushing to GitHub"
    echo "Make sure you have the correct permissions and repository URL"
fi
