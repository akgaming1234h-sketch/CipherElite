# Deployment Guide - Free Fire Tournament Website

## 🚀 Quick Start (Local Development)

```bash
cd freefire-tournament
npm install
npm run dev
```

Visit `http://localhost:3000` to view the website.

## 📦 Production Build

```bash
npm run build
npm start
```

The build has been tested and compiles successfully with no errors.

## ☁️ Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
cd freefire-tournament
vercel
```

3. **Follow the prompts**:
   - Set up and deploy
   - Link to existing project or create new
   - Confirm settings

4. **Production Deployment**:
```bash
vercel --prod
```

**Advantages**:
- Zero configuration needed
- Automatic HTTPS
- Global CDN
- Instant deployments
- Preview deployments for branches

### Option 2: Netlify

1. **Install Netlify CLI**:
```bash
npm i -g netlify-cli
```

2. **Build the project**:
```bash
npm run build
```

3. **Deploy**:
```bash
netlify deploy --prod
```

4. **Or use Netlify UI**:
   - Connect your Git repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

### Option 3: Docker

1. **Create Dockerfile** (already included if needed):
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build the app
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

2. **Build and run**:
```bash
docker build -t freefire-tournament .
docker run -p 3000:3000 freefire-tournament
```

### Option 4: Traditional VPS (DigitalOcean, AWS, etc.)

1. **SSH into your server**

2. **Install Node.js 18+**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Clone and setup**:
```bash
git clone <your-repo>
cd freefire-tournament
npm install
npm run build
```

4. **Use PM2 for process management**:
```bash
npm i -g pm2
pm2 start npm --name "freefire-tournament" -- start
pm2 save
pm2 startup
```

5. **Setup Nginx as reverse proxy**:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔧 Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
# API Configuration (when backend is ready)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Discord Integration
NEXT_PUBLIC_DISCORD_INVITE=https://discord.gg/yourserver

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Email Service (for notifications)
EMAIL_SERVICE_API_KEY=your_key_here
```

## 📊 Performance Optimization

### Already Implemented
- ✅ Static page generation
- ✅ Optimized Tailwind CSS
- ✅ Minimal JavaScript bundle
- ✅ Responsive images ready

### Additional Optimizations
1. **Add Image Optimization**:
   - Use Next.js `<Image>` component
   - Configure `next.config.ts` for external images

2. **Enable Compression**:
```javascript
// next.config.ts
const nextConfig = {
  compress: true,
}
```

3. **Add Analytics**:
   - Google Analytics
   - Vercel Analytics
   - Custom event tracking

## 🔒 Security Considerations

### Before Production
1. **Environment Variables**: Never commit `.env.local`
2. **API Keys**: Use server-side API routes for sensitive keys
3. **CORS**: Configure proper CORS policies
4. **Rate Limiting**: Implement rate limiting for forms
5. **Input Validation**: Add server-side validation
6. **HTTPS**: Always use HTTPS in production

### Recommended Headers
```javascript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}
```

## 📈 Monitoring

### Recommended Tools
- **Vercel Analytics**: Built-in performance monitoring
- **Sentry**: Error tracking and monitoring
- **LogRocket**: Session replay and debugging
- **Google Analytics**: User behavior tracking

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test # when tests are added
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🧪 Testing Before Deployment

### Checklist
- [ ] Run `npm run build` successfully
- [ ] Test all pages load correctly
- [ ] Verify responsive design on mobile
- [ ] Test form submissions
- [ ] Check all links work
- [ ] Verify navigation on all pages
- [ ] Test filters on tournament page
- [ ] Ensure no console errors

### Commands
```bash
# Build test
npm run build

# Type check
npm run type-check # if script exists

# Lint
npm run lint
```

## 📱 Domain Setup

### Custom Domain on Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. Wait for SSL certificate (automatic)

### DNS Configuration
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

## 🎉 Post-Deployment

### Verify
1. Visit your production URL
2. Test all functionality
3. Check mobile responsiveness
4. Verify SSL certificate
5. Test form submissions
6. Check page load speeds

### Announce
- Share on social media
- Notify Free Fire community
- Post in Discord servers
- Create promotional content

---

**Current Status**: ✅ Ready for deployment
**Build Status**: ✅ Production build successful
**Recommended Platform**: Vercel (easiest) or Netlify
