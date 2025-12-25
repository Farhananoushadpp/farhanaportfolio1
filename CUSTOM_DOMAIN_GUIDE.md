# FarhanaPortfolio Custom Domain Setup Guide

## Domain Options for "farhanaportfolio"

### Option 1: farhanaportfolio.com

- Purchase from: Namecheap, GoDaddy, Google Domains
- Cost: ~$10-15/year

### Option 2: farhanaportfolio.dev

- Purchase from: Google Domains, Namecheap
- Cost: ~$12-20/year

### Option 3: farhanaportfolio.tech

- Purchase from: Namecheap, GoDaddy
- Cost: ~$8-12/year

## Deployment Steps

### Step 1: Buy Your Domain

1. Choose your preferred domain extension (.com, .dev, .tech)
2. Purchase from any domain registrar
3. Note: .com is most professional and recommended

### Step 2: Deploy to Platform

#### Vercel (Recommended)

1. Go to vercel.com
2. Upload your project folder
3. In project settings → Domains → Add your domain
4. Vercel will provide DNS records

#### Netlify

1. Go to netlify.com
2. Drag and drop your project folder
3. Site settings → Domain management → Add custom domain
4. Netlify will provide DNS records

### Step 3: Configure DNS

After deployment, update your domain's DNS settings:

#### For Vercel:

```
Type: CNAME
Name: @
Value: cname.vercel-dns.com

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### For Netlify:

```
Type: CNAME
Name: @
Value: your-site-name.netlify.app

Type: CNAME
Name: www
Value: your-site-name.netlify.app
```

### Step 4: Verify

1. Wait 24-48 hours for DNS propagation
2. Visit your domain to confirm it works
3. Test all features including contact form

## Current Configuration

Your portfolio is configured for:

- Title: "Farhana P | Software Developer"
- Favicon: profile.jpg
- Contact Form: Sends to farhananoushad1212@gmail.com
- Ready for custom domain deployment

## Next Actions

1. Choose and buy your domain
2. Deploy to Vercel or Netlify
3. Configure DNS settings
4. Test your live portfolio at farhanaportfolio
