# GitHub Repository Setup Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Fill in the repository details:
   - **Repository name**: `image-resizer-app` (or your preferred name)
   - **Description**: `A modern web application for resizing images, removing backgrounds, and downloading processed images`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

## Step 2: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/image-resizer-app.git

# Rename the default branch to 'main' (GitHub's default)
git branch -M main

# Push the code to GitHub
git push -u origin main
```

## Step 3: Verify

1. Go to your GitHub repository URL
2. You should see all your files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `.gitignore`

## Step 4: Enable GitHub Pages (Optional)

To make your app live on the web:

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"
7. Your app will be available at: `https://YOUR_USERNAME.github.io/image-resizer-app`

## Troubleshooting

If you get authentication errors:
1. Use GitHub CLI: `gh auth login`
2. Or set up SSH keys
3. Or use a personal access token

Need help? Check GitHub's documentation or let me know!
