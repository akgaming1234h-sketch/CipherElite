# 🚀 Quick Start Guide

Get the Free Fire Tournament website running in 3 simple steps!

## Step 1: Navigate to Project
```bash
cd /vercel/sandbox/freefire-tournament
```

## Step 2: Install Dependencies
```bash
npm install
```

## Step 3: Start Development Server
```bash
npm run dev
```

## 🎉 That's It!

Open your browser and visit:
```
http://localhost:3000
```

---

## 📋 Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🌐 Pages to Explore

Once the server is running, visit these pages:

1. **Homepage**
   - URL: `http://localhost:3000/`
   - Features: Hero section, tournament cards, features

2. **All Tournaments**
   - URL: `http://localhost:3000/tournaments`
   - Features: Tournament listing with filters

3. **Tournament Details**
   - URL: `http://localhost:3000/tournaments/1`
   - Features: Full tournament info, rules, prizes, brackets

4. **Registration**
   - URL: `http://localhost:3000/tournaments/register`
   - Features: Registration form with validation

5. **Rules**
   - URL: `http://localhost:3000/rules`
   - Features: Complete tournament rules

---

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 is busy, use a different port:
```bash
PORT=3001 npm run dev
```

### Node Version Issues
Ensure you have Node.js 18 or higher:
```bash
node --version
```

### Clear Cache
If you encounter issues:
```bash
rm -rf .next
npm run dev
```

### Reinstall Dependencies
If packages are corrupted:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Testing Responsive Design

### Using Browser DevTools
1. Open DevTools (F12)
2. Click device toolbar icon (Ctrl+Shift+M)
3. Select device or enter custom dimensions

### Recommended Test Sizes
- **Mobile**: 375x667 (iPhone SE)
- **Tablet**: 768x1024 (iPad)
- **Desktop**: 1920x1080 (Full HD)

---

## 🎨 Customization Quick Tips

### Change Colors
Edit gradient colors in any component:
```tsx
// Current: Orange to Red
className="bg-gradient-to-r from-orange-600 to-red-600"

// Example: Blue to Purple
className="bg-gradient-to-r from-blue-600 to-purple-600"
```

### Update Tournament Data
Edit the mock data in:
- `app/page.tsx` (Homepage tournaments)
- `app/tournaments/page.tsx` (All tournaments)
- `app/tournaments/[id]/page.tsx` (Tournament details)

### Modify Navigation Links
Edit `components/Navigation.tsx` to add/remove menu items.

---

## 📚 Documentation Files

- **README.md** - Complete project documentation
- **FEATURES.md** - Detailed feature list
- **DEPLOYMENT.md** - Deployment instructions
- **VISUAL_GUIDE.md** - Design and layout guide
- **PROJECT_SUMMARY.md** - Project overview
- **QUICKSTART.md** - This file

---

## 🆘 Need Help?

### Check Documentation
All documentation is in the project root directory.

### Common Issues
1. **Build errors**: Run `npm run build` to see detailed errors
2. **TypeScript errors**: Check `tsconfig.json` configuration
3. **Styling issues**: Verify Tailwind CSS is working

### Project Structure
```
freefire-tournament/
├── app/              # Pages and routes
├── components/       # Reusable components
├── public/          # Static files
└── *.md             # Documentation
```

---

## ✅ Verification Checklist

After starting the server, verify:

- [ ] Homepage loads without errors
- [ ] Navigation menu works
- [ ] Tournament cards are visible
- [ ] Filters work on tournaments page
- [ ] Registration form displays correctly
- [ ] Mobile menu toggles properly
- [ ] All links navigate correctly
- [ ] No console errors

---

## 🎯 Next Steps

1. **Explore the website** - Click through all pages
2. **Test responsiveness** - Try different screen sizes
3. **Read documentation** - Check FEATURES.md and DEPLOYMENT.md
4. **Customize content** - Update tournament data
5. **Deploy** - Follow DEPLOYMENT.md when ready

---

## 🚀 Ready to Deploy?

When you're ready to deploy to production:

1. Build the project:
```bash
npm run build
```

2. Test the production build:
```bash
npm start
```

3. Deploy to Vercel (easiest):
```bash
npm i -g vercel
vercel
```

See **DEPLOYMENT.md** for detailed deployment instructions.

---

**Happy Coding! 🎮🔥**
