# Free Fire Tournament Website

A modern, responsive tournament platform for Free Fire competitive gaming. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎮 **Tournament Listings** - Browse all available tournaments with filters
- 📝 **Registration System** - Easy-to-use registration forms for teams
- 🏆 **Tournament Details** - Comprehensive tournament information including rules, prizes, and schedules
- 📊 **Bracket Visualization** - View tournament brackets and match results
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎨 **Modern Design** - Dark theme with Free Fire-inspired orange/red gradient accents
- ⚡ **Fast Performance** - Built with Next.js for optimal loading speeds

## Pages

- **Home** (`/`) - Hero section, features, and upcoming tournaments
- **Tournaments** (`/tournaments`) - Complete tournament listing with filters
- **Tournament Details** (`/tournaments/[id]`) - Detailed view with rules, prizes, brackets, and schedule
- **Registration** (`/tournaments/register`) - Tournament registration form
- **Rules** (`/rules`) - Comprehensive tournament rules and policies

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
│   │   │   └── page.tsx          # Tournament details page
│   │   ├── register/
│   │   │   └── page.tsx          # Registration form
│   │   └── page.tsx              # Tournament listing
│   ├── rules/
│   │   └── page.tsx              # Rules page
│   ├── layout.tsx                # Root layout with navigation
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── components/
│   ├── Navigation.tsx            # Header navigation
│   └── Footer.tsx                # Footer component
└── public/                       # Static assets
```

## Customization

### Colors

The website uses a Free Fire-inspired color scheme. To customize colors, modify the Tailwind classes:

- Primary gradient: `from-orange-600 to-red-600`
- Background: `bg-gray-900`, `bg-gray-800`
- Borders: `border-gray-700`

### Tournament Data

Currently using mock data. To integrate with a backend:

1. Create API routes in `app/api/`
2. Replace mock data with API calls using `fetch` or a library like `axios`
3. Add environment variables for API endpoints

### Adding New Pages

Create new directories in the `app/` folder following Next.js App Router conventions.

## Features to Add

- User authentication and profiles
- Live tournament streaming integration
- Real-time bracket updates
- Payment integration for entry fees
- Admin dashboard for tournament management
- Email notifications
- Discord bot integration

## License

This project is open source and available under the MIT License.

## Support

For questions or support, join our Discord server or contact the development team.

---

Built with ❤️ for the Free Fire community
