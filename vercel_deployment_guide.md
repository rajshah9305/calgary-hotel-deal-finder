# Deploy TSX App to Vercel via GitHub - Complete Guide

## Overview
This guide shows you how to deploy your Calgary Hotel Deal Finder (or any TSX/React app) to Vercel using GitHub integration.

## Prerequisites
- GitHub account
- Vercel account (free)
- Basic knowledge of Git commands

## Step 1: Set Up Your React Project

### 1.1 Create a New React Project with TypeScript
```bash
# Using Create React App with TypeScript
npx create-react-app calgary-hotel-finder --template typescript
cd calgary-hotel-finder

# Or using Vite (recommended for better performance)
npm create vite@latest calgary-hotel-finder -- --template react-ts
cd calgary-hotel-finder
npm install
```

### 1.2 Install Required Dependencies
```bash
# Install Lucide React for icons
npm install lucide-react

# Install Tailwind CSS for styling
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 1.3 Configure Tailwind CSS
Update `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Step 2: Add Your TSX Component

### 2.1 Replace `src/App.tsx` with your Calgary Hotel Finder code:
```tsx
import React, { useState, useEffect } from 'react';
import { Search, Calendar, MapPin, DollarSign, Star, Users, Filter, ExternalLink, Phone, Wifi, Car, Coffee, Utensils, Dumbbell, Bath } from 'lucide-react';

// Your complete Calgary Hotel Deal Finder component code goes here
const CalgaryHotelDealFinder = () => {
  // ... (paste your complete component code)
};

function App() {
  return (
    <div className="App">
      <CalgaryHotelDealFinder />
    </div>
  );
}

export default App;
```

### 2.2 Update `src/App.css` (optional):
```css
.App {
  text-align: center;
}

/* Remove default styling if using Tailwind */
```

## Step 3: Test Locally

```bash
# Start development server
npm start

# Or if using Vite
npm run dev
```

Visit `http://localhost:3000` to verify everything works.

## Step 4: Prepare for Production

### 4.1 Create Production Build
```bash
npm run build
```

### 4.2 Create Essential Files

**Create `vercel.json` (optional but recommended):**
```json
{
  "framework": "create-react-app",
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start",
  "installCommand": "npm install"
}
```

**Update `package.json` to ensure proper scripts:**
```json
{
  "name": "calgary-hotel-finder",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1",
    "typescript": "^4.9.5"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

## Step 5: Set Up GitHub Repository

### 5.1 Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Calgary Hotel Deal Finder"
```

### 5.2 Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click **"New"** or **"+"** → **"New repository"**
3. Name your repository: `calgary-hotel-finder`
4. Make it **Public** (required for free Vercel hosting)
5. Don't initialize with README (you already have files)
6. Click **"Create repository"**

### 5.3 Connect Local Repository to GitHub
```bash
# Add remote origin (replace with your username)
git remote add origin https://github.com/YOUR_USERNAME/calgary-hotel-finder.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 6: Deploy to Vercel

### Method 1: Vercel Dashboard (Recommended)

1. **Go to [Vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Import from GitHub:**
   - Select your `calgary-hotel-finder` repository
   - Click **"Import"**

5. **Configure Project:**
   - **Framework Preset**: Create React App (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `build` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

6. **Click "Deploy"**

### Method 2: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Found project name, link to it? Y
# - In which directory is your code located? ./
```

## Step 7: Configure Custom Domain (Optional)

1. **In Vercel Dashboard:**
   - Go to your project
   - Click **"Domains"** tab
   - Add your custom domain
   - Follow DNS configuration instructions

## Step 8: Set Up Automatic Deployments

**Vercel automatically deploys when you push to GitHub:**

```bash
# Make changes to your code
git add .
git commit -m "Update hotel data"
git push origin main

# Vercel automatically redeploys!
```

## Project Structure
```
calgary-hotel-finder/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.tsx          # Your main component
│   ├── App.css
│   ├── index.tsx
│   ├── index.css        # Tailwind imports
│   └── react-app-env.d.ts
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vercel.json          # Optional Vercel config
└── README.md
```

## Environment Variables (If Needed)

### For API keys or sensitive data:

1. **Create `.env.local`:**
```bash
REACT_APP_BOOKING_API_KEY=your_api_key_here
REACT_APP_GOOGLE_MAPS_KEY=your_maps_key_here
```

2. **Add to Vercel Dashboard:**
   - Go to Project Settings
   - Environment Variables
   - Add your variables

3. **Add to `.gitignore`:**
```
# Environment variables
.env.local
.env
```

## Troubleshooting Common Issues

### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

### Deployment Issues
- Ensure all dependencies are in `package.json`
- Check build logs in Vercel dashboard
- Verify Node.js version compatibility

## Performance Optimization

### 1. Code Splitting
```tsx
import { lazy, Suspense } from 'react';

const HotelFinder = lazy(() => import('./components/HotelFinder'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HotelFinder />
    </Suspense>
  );
}
```

### 2. Image Optimization
```tsx
// Use next/image or optimize images before deployment
import hotelImage from '../assets/hotel-optimized.webp';
```

### 3. Bundle Analysis
```bash
npm install --save-dev webpack-bundle-analyzer
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

## Security Best Practices

1. **Never commit sensitive data**
2. **Use environment variables for API keys**
3. **Enable HTTPS (automatic with Vercel)**
4. **Add security headers in `vercel.json`:**

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

## Final Deployment Checklist

- [ ] ✅ Local development working
- [ ] ✅ Production build successful (`npm run build`)
- [ ] ✅ GitHub repository created and pushed
- [ ] ✅ Vercel account connected to GitHub
- [ ] ✅ Project deployed on Vercel
- [ ] ✅ Custom domain configured (optional)
- [ ] ✅ Environment variables added (if needed)
- [ ] ✅ Automatic deployments working

## Your Live URL

After deployment, your app will be available at:
- **Vercel URL**: `https://calgary-hotel-finder.vercel.app`
- **Custom Domain**: `https://your-domain.com` (if configured)

## Next Steps

1. **Add Analytics**: Integrate Google Analytics or Vercel Analytics
2. **Performance Monitoring**: Use Vercel Speed Insights
3. **SEO Optimization**: Add meta tags and sitemap
4. **Progressive Web App**: Add service worker for offline functionality

Your Calgary Hotel Deal Finder is now live and automatically deploys whenever you push changes to GitHub!