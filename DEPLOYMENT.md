# Portfolio Deployment Guide

## Quick Deployment Options

### Option 1: Vercel (Recommended - Free & Fast)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Email
3. Click "New Project"
4. Upload your project folder
5. Vercel will auto-detect React/Vite
6. Add your custom domain in project settings

### Option 2: Netlify (Free & Easy)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your entire project folder
3. Netlify will build and deploy automatically
4. Add custom domain in site settings

### Option 3: GitHub Pages (Free)

1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Select GitHub Actions as source
4. Add custom domain in Pages settings

## Custom Domain Setup

### After Deployment:

1. Buy domain from Namecheap, GoDaddy, etc.
2. In deployment platform settings, add your domain
3. Update DNS records as instructed by platform
4. Wait 24-48 hours for DNS propagation

### Example DNS Records:

```
Type: A Record
Name: @ (your domain)
Value: Platform's IP address

Type: CNAME
Name: www
Value: Platform's domain
```

## Production Build Commands

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy dist folder contents
```

## Contact Form Configuration

Your contact form is already configured with FormSubmit.co and will work on any domain:

- Emails go to: farhananoushad1212@gmail.com
- FormSubmit ID: ce9d9425893cd899616fef4fbe957dcd
- Works immediately after deployment

## Next Steps

1. Choose deployment platform
2. Deploy your portfolio
3. Configure custom domain
4. Test all features including contact form
5. Update any hardcoded URLs if needed
