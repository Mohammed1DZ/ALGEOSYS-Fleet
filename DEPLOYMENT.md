# 🚀 Quick Deployment Guide

## ✅ Pre-deployment Checklist

- [x] Dependencies installed (`npm install`)
- [x] Build successful (`npm run build`)
- [x] `dist` folder created with all assets
- [x] Configuration files in place

## 🌐 Netlify Deployment

### Option 1: Drag & Drop (Easiest)
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deploy area
4. Your site is live! 🎉

### Option 2: Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect Netlify to your repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy automatically on every push

### Option 3: CLI Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 🚀 Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📁 What Gets Deployed

The `dist` folder contains:
- `index.html` - Main HTML file
- `assets/` - JavaScript, CSS, and other assets
- `images/` - Static images
- `_redirects` - Netlify routing rules
- `favicon.svg` - Site icon
- `robots.txt` - Search engine rules

## 🔧 Environment Variables (Optional)

Create a `.env` file for custom configuration:
```env
VITE_APP_TITLE=ALGEOSYS Fleet
VITE_API_URL=your-api-url
```

## 🎯 Custom Domain

After deployment:
1. Go to your Netlify dashboard
2. Click "Domain settings"
3. Add your custom domain
4. Configure DNS if needed

## 📱 Testing Your Deployment

1. **Local Preview**: `npm run preview`
2. **Build Check**: `npm run build`
3. **Lint Check**: `npm run lint`

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (18+ recommended)
- Clear `node_modules` and reinstall
- Check for TypeScript errors

### Site Not Loading
- Verify `_redirects` file is in `dist` folder
- Check Netlify build logs
- Ensure base path is set to `/`

### Routing Issues
- Verify SPA redirects are configured
- Check that all routes redirect to `index.html`

---

**Your ALGEOSYS Fleet app is ready for deployment! 🚀**
