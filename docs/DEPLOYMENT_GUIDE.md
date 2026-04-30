# Deployment Guide

## Deploy to Vercel

### Option 1: Dashboard (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/thumbcraft-studio.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Framework: Vite (auto-detected)
   - Click "Deploy"

3. **Set Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`
   - Redeploy

### Option 2: CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Custom Domain

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. Wait for SSL certificate (automatic)

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All images display
- [ ] Contact form works
- [ ] Dark/light mode works
- [ ] Mobile responsive
- [ ] Animations smooth
- [ ] No console errors
- [ ] SEO meta tags present

## Performance Optimization

### Vercel Settings
- Enable "Automatically expose System Environment Variables"
- Set Node.js version to 20.x
- Enable Edge Functions if needed

### Build Settings
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Monitoring

### Vercel Analytics
1. Go to Project → Analytics
2. Enable Web Vitals
3. Monitor Core Web Vitals

### Error Tracking
- Check Vercel Logs for errors
- Set up error alerts
- Monitor function execution

## Updates

### Automatic Deployments
- Push to `main` branch
- Vercel auto-deploys
- Preview deployments for PRs

### Manual Deployments
```bash
vercel --prod
```

## Troubleshooting

### Build Fails
1. Check build logs in Vercel
2. Run `npm run build` locally
3. Fix any TypeScript errors
4. Ensure all dependencies installed

### Images Not Loading
1. Verify images are in `public/assets/`
2. Check file paths are correct
3. Ensure images are committed to Git
4. Check file size limits

### Environment Variables
1. Verify all variables are set in Vercel
2. Redeploy after adding variables
3. Check variable names match exactly
4. Ensure no trailing spaces

## Security

- Never commit `.env.local`
- Use Vercel's environment variables
- Enable Vercel's DDoS protection
- Keep dependencies updated
