# Visual Guide - Free Fire Tournament Website

## 🎨 Design Overview

This document describes the visual appearance and layout of each page.

---

## 1. Homepage (`/`)

### Hero Section
```
┌─────────────────────────────────────────────────────────┐
│  [Orange/Red Gradient Background]                       │
│                                                          │
│              Free Fire                                   │
│         Tournament Arena                                 │
│                                                          │
│  Join the ultimate battle royale competition.           │
│  Compete with the best players, win amazing prizes      │
│                                                          │
│  [Browse Tournaments]  [Register Now]                    │
└─────────────────────────────────────────────────────────┘
```

### Features Section (3 Cards)
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   [$]        │  │   [⚡]       │  │   [🏆]       │
│              │  │              │  │              │
│ Big Prize    │  │ Fair         │  │ Professional │
│ Pools        │  │ Competition  │  │ Setup        │
│              │  │              │  │              │
│ Description  │  │ Description  │  │ Description  │
└──────────────┘  └──────────────┘  └──────────────┘
```

### Upcoming Tournaments (3 Cards)
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ [🔥 Image]   │  │ [🔥 Image]   │  │ [🔥 Image]   │
│ [Open Badge] │  │ [Open Badge] │  │ [Coming Soon]│
│              │  │              │  │              │
│ Championship │  │ Squad        │  │ Solo Masters │
│ 2025         │  │ Showdown     │  │ Cup          │
│              │  │              │  │              │
│ Date: Nov 15 │  │ Date: Nov 22 │  │ Date: Dec 1  │
│ Prize: $50K  │  │ Prize: $25K  │  │ Prize: $30K  │
│ Slots: 64/100│  │ Slots: 48/64 │  │ Slots: 0/128 │
│              │  │              │  │              │
│ [View Details]│  │ [View Details]│  │ [View Details]│
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 2. Tournament Listing (`/tournaments`)

### Header
```
┌─────────────────────────────────────────────────────────┐
│  All Tournaments                                         │
│  Browse and join exciting Free Fire tournaments          │
└─────────────────────────────────────────────────────────┘
```

### Filters
```
[All Tournaments] [Open Registration] [Coming Soon]
```

### Tournament Grid (6 Cards)
```
┌──────────┐ ┌──────────┐ ┌──────────┐
│ [Image]  │ │ [Image]  │ │ [Image]  │
│ [Badge]  │ │ [Badge]  │ │ [Badge]  │
│          │ │          │ │          │
│ Name     │ │ Name     │ │ Name     │
│ Type     │ │ Type     │ │ Type     │
│ Region   │ │ Region   │ │ Region   │
│ Date     │ │ Date     │ │ Date     │
│ Prize    │ │ Prize    │ │ Prize    │
│ Slots    │ │ Slots    │ │ Slots    │
│          │ │          │ │          │
│ [Details]│ │ [Details]│ │ [Details]│
└──────────┘ └──────────┘ └──────────┘
```

---

## 3. Tournament Details (`/tournaments/[id]`)

### Layout (2 Columns)
```
┌─────────────────────────────────────┬──────────────┐
│ Hero Section                        │              │
│ [Badges] Championship 2025          │   $50,000    │
│ Date: Nov 15 | Time: 18:00 UTC      │  Prize Pool  │
│                                     │ [Register]   │
├─────────────────────────────────────┼──────────────┤
│ About Tournament                    │ Schedule     │
│ Description text...                 │ ┌──────────┐ │
│                                     │ │ Reg: Now │ │
├─────────────────────────────────────┤ │ Check-in │ │
│ Tournament Rules                    │ │ Round 1  │ │
│ • Rule 1                            │ │ Round 2  │ │
│ • Rule 2                            │ │ Semi     │ │
│ • Rule 3                            │ │ Finals   │ │
│                                     │ └──────────┘ │
├─────────────────────────────────────┤              │
│ Prize Distribution                  │ Need Help?   │
│ 1st: $20,000 + Trophy              │ Join Discord │
│ 2nd: $12,000 + Trophy              │              │
│ 3rd: $8,000 + Trophy               │              │
│                                     │              │
├─────────────────────────────────────┤              │
│ Tournament Bracket                  │              │
│ Team Phoenix vs Team Dragon [TBD]   │              │
│ Team Thunder vs Team Storm  [TBD]   │              │
│ Team Blaze vs Team Frost    [TBD]   │              │
└─────────────────────────────────────┴──────────────┘
```

---

## 4. Registration Form (`/tournaments/register`)

### Form Layout
```
┌─────────────────────────────────────────────────────────┐
│  Tournament Registration                                 │
│  Fill out the form below to register                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Select Tournament *                                      │
│ [Dropdown: Choose a tournament...]                       │
│                                                          │
│ Team Type *                                              │
│ [Dropdown: Solo / Duo / Squad]                           │
│                                                          │
│ Team Name *                                              │
│ [Input: Enter your team name]                            │
│                                                          │
│ Team Leader In-Game Name *                               │
│ [Input: Enter your in-game name]                         │
│                                                          │
│ Team Leader Player ID *                                  │
│ [Input: Enter your Free Fire player ID]                 │
│                                                          │
│ Email Address *                                          │
│ [Input: your.email@example.com]                          │
│                                                          │
│ Discord Username *                                       │
│ [Input: username#1234]                                   │
│                                                          │
│ Region *                                                 │
│ [Dropdown: Select your region...]                        │
│                                                          │
│ [✓] I agree to the tournament rules                      │
│                                                          │
│         [Complete Registration]                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ ℹ️ Important Information                                 │
│ • Registration closes 24 hours before tournament         │
│ • All team members must be available                     │
│ • Make sure your Free Fire ID is correct                 │
└─────────────────────────────────────────────────────────┘
```

### Success Screen
```
┌─────────────────────────────────────────────────────────┐
│                    [✓ Green Circle]                      │
│                                                          │
│           Registration Successful!                       │
│                                                          │
│  Thank you for registering! We've sent a confirmation    │
│  email to your.email@example.com                         │
│                                                          │
│  Next Steps:                                             │
│  1. Check your email for tournament details              │
│  2. Join our Discord server for updates                  │
│  3. Be online 15 minutes before start                    │
│  4. Follow all tournament rules                          │
│                                                          │
│         [Register Another Team]                          │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Rules Page (`/rules`)

### Layout
```
┌─────────────────────────────────────────────────────────┐
│  Tournament Rules                                        │
│  Please read and understand all rules                    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ ⚠️ Important Notice                                      │
│ Violation of any rules may result in disqualification   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ [1] General Rules                                        │
│ • All participants must be 13 years or older             │
│ • Players must have a valid Free Fire account            │
│ • Account level must be 30 or above                      │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ [2] Team Requirements                                    │
│ • Squad tournaments require 4 players per team           │
│ • Duo tournaments require 2 players per team             │
│ • Solo tournaments are individual entries                │
└─────────────────────────────────────────────────────────┘

[... 4 more sections ...]

┌─────────────────────────────────────────────────────────┐
│ Anti-Cheat Policy                                        │
│ We take fair play very seriously...                      │
│ • Real-time monitoring                                   │
│ • Manual review of suspicious gameplay                   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│         Questions About Rules?                           │
│  Contact our support team for clarification             │
│                                                          │
│    [Join Discord]  [Contact Support]                     │
└─────────────────────────────────────────────────────────┘
```

---

## 6. Navigation (All Pages)

### Desktop Navigation
```
┌─────────────────────────────────────────────────────────┐
│ [FF Logo] FF Tournament    Home Tournaments Register    │
│                            Rules            [Join Now]   │
└─────────────────────────────────────────────────────────┘
```

### Mobile Navigation (Collapsed)
```
┌─────────────────────────────────────────────────────────┐
│ [FF Logo] FF Tournament                    [☰ Menu]     │
└─────────────────────────────────────────────────────────┘
```

### Mobile Navigation (Expanded)
```
┌─────────────────────────────────────────────────────────┐
│ [FF Logo] FF Tournament                    [✕ Close]    │
├─────────────────────────────────────────────────────────┤
│ Home                                                     │
│ Tournaments                                              │
│ Register                                                 │
│ Rules                                                    │
│ [Join Now]                                               │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Footer (All Pages)

```
┌─────────────────────────────────────────────────────────┐
│ [FF Logo]        Quick Links    Support      Connect    │
│ FF Tournament    • Home         • FAQ        [f] [𝕏]    │
│                  • Tournaments  • Contact    [▶] [📱]   │
│ The ultimate     • Register     • Privacy               │
│ Free Fire        • Rules        • Terms                 │
│ tournament                                               │
│ platform                                                 │
├─────────────────────────────────────────────────────────┤
│        © 2025 Free Fire Tournament. All rights reserved │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Palette

### Primary Colors
- **Orange**: `#ea580c` (orange-600)
- **Red**: `#dc2626` (red-600)
- **Gradient**: `from-orange-600 to-red-600`

### Background Colors
- **Dark**: `#0a0a0a` (gray-900)
- **Medium**: `#1f1f1f` (gray-800)
- **Light**: `#374151` (gray-700)

### Status Colors
- **Open/Success**: `#22c55e` (green-500)
- **Coming Soon**: `#3b82f6` (blue-500)
- **Full/Error**: `#ef4444` (red-500)

### Text Colors
- **Heading**: `#ffffff` (white)
- **Body**: `#d1d5db` (gray-300)
- **Muted**: `#9ca3af` (gray-400)
- **Subtle**: `#6b7280` (gray-500)

---

## 📱 Responsive Breakpoints

### Mobile (< 640px)
- Single column layouts
- Stacked cards
- Hamburger menu
- Full-width buttons

### Tablet (640px - 1024px)
- 2-column grids
- Condensed navigation
- Adjusted spacing

### Desktop (> 1024px)
- 3-column grids
- Full navigation
- Sidebar layouts
- Maximum width: 1280px

---

## ✨ Interactive Elements

### Hover Effects
- **Buttons**: Scale up (1.05), darker gradient
- **Cards**: Scale up (1.05), orange border
- **Links**: Color change to orange

### Transitions
- All transitions: `transition-all`
- Duration: Default (150ms)
- Easing: Default (ease)

### Animations
- Smooth page transitions
- Form validation feedback
- Menu slide animations

---

This visual guide provides a complete overview of the website's design and layout!
