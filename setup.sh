#!/bin/bash
git init
git add .
git commit -m "Initial commit - Weather Forecast Application by M Poojitha (Prathyusha Engineering College)"
read -p "Enter your GitHub repository URL: " repo_url
git remote add origin "$repo_url"
git branch -M main
git push -u origin main
echo ""
echo "✅ Project successfully pushed to GitHub!"
echo "🌐 Go to Settings → Pages → set Branch: main → /(root) → Save."
