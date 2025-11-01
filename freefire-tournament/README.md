# Free Fire Tournament Website

A modern, responsive tournament platform for Free Fire gaming competitions built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🏆 **Tournament Listings** - Browse all available tournaments with filters
- 📝 **Player Registration** - Easy registration system for solo, duo, and squad tournaments
- 🎮 **Tournament Details** - Comprehensive tournament information with bracket visualization
- 📊 **Global Leaderboard** - Track top players and their statistics
- 📋 **Rules & Guidelines** - Clear tournament rules and fair play policies
- 📱 **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- 🎨 **Modern UI** - Dark theme with vibrant Free Fire-inspired colors

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd freefire-tournament
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
freefire-tournament/
├── app/
│   ├── tournaments/
│   │   ├── [id]/
│   │   │   └── page.tsx      # Tournament detail page
│   │   └── page.tsx          # Tournaments listing
│   ├── register/
│   │   └── page.tsx          # Registration form
│   ├── leaderboard/
│   │   └── page.tsx          # Global leaderboard
│   ├── rules/
│   │   └── page.tsx          # Tournament rules
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Homepage
│   └── globals.css           # Global styles
├── components/
│   ├── Navigation.tsx        # Header navigation
│   └── Footer.tsx            # Footer component
└── public/                   # Static assets
```

## Pages

### Home (`/`)
- Hero section with call-to-action
- Featured tournaments showcase
- Platform statistics
- Key features highlight
- Call-to-action section

### Tournaments (`/tournaments`)
- Complete tournament listings
- Filter by status (Live, Upcoming, Registration Open)
- Tournament cards with key information
- Direct links to tournament details

### Tournament Details (`/tournaments/[id]`)
- Comprehensive tournament information
- Prize pool breakdown
- Tournament rules
- Live bracket visualization
- Quick registration access

### Registration (`/register`)
- Multi-step registration form
- Support for Solo, Duo, and Squad tournaments
- Form validation
- Success confirmation

### Leaderboard (`/leaderboard`)
- Global player rankings
- Player statistics (Wins, Kills, Points)
- Top 3 player highlights
- Pagination support

### Rules (`/rules`)
- General tournament rules
- Fair play policy
- Team tournament guidelines
- Prize distribution information
- Technical requirements

## Customization

### Colors
The project uses a Free Fire-inspired color scheme with orange and red gradients. You can customize colors in the Tailwind classes throughout the components.

### Tournament Data
Tournament data is currently hardcoded in the components. To connect to a real backend:
1. Create API routes in `app/api/`
2. Replace static data with API calls
3. Add state management (e.g., React Context, Zustand)

### Adding New Pages
1. Create a new folder in `app/`
2. Add a `page.tsx` file
3. The route will be automatically available

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
Build the project and deploy the `.next` folder:
```bash
npm run build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please contact the development team or open an issue in the repository.

---

Built with ❤️ for the Free Fire gaming community
