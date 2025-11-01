# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd freefire-tournament
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Overview

### Main Pages
- **/** - Homepage with hero section and featured tournaments
- **/tournaments** - Browse all tournaments with filters
- **/tournaments/[id]** - Detailed tournament view with brackets
- **/register** - Player registration form
- **/leaderboard** - Global player rankings
- **/rules** - Tournament rules and guidelines

### Key Components
- **Navigation.tsx** - Responsive header with mobile menu
- **Footer.tsx** - Site footer with links

## 🎨 Customization Tips

### Change Colors
The site uses orange/red gradients for Free Fire branding. To customize:
- Search for `from-orange-500 to-red-600` in components
- Replace with your preferred Tailwind color classes

### Add New Tournaments
Edit the tournament data in:
- `app/page.tsx` (featured tournaments)
- `app/tournaments/page.tsx` (all tournaments)
- `app/tournaments/[id]/page.tsx` (tournament details)

### Modify Styles
- Global styles: `app/globals.css`
- Component styles: Inline Tailwind classes

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📦 Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React 19

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deployment
```bash
npm run build
# Deploy the .next folder to your hosting provider
```

## 💡 Tips
- All pages are responsive by default
- Dark theme is the primary design
- No external icon libraries used
- Forms include basic validation
- Tournament data is currently static (connect to API for dynamic data)

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Type Errors
```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check `postcss.config.mjs` and `globals.css`

## 📞 Need Help?
- Check the main README.md for detailed documentation
- Review Next.js documentation: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs

---

Happy coding! 🎮
