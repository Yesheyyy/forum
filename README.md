# 🐉 Druk Forum — Voice of Bhutan

A community forum platform built for the people of Bhutan, featuring rich discussion categories, authentication, and an elegant dark UI inspired by Bhutanese tradition.

## Features

- **6 Forum Categories**: Announcements, Suggestions, General Discussion, Events, Policies, Creativity
- **Authentication**: Sign up, Sign in, Logout, with "Keep Me Logged In" persistence
- **Posts**: Create, like, delete posts with category tags
- **Comments**: Nested comments with likes
- **Search**: Real-time search by title, content, author, or tags
- **Zod Validation**: All forms validated with Zod schemas
- **Persistent Storage**: Data persists in localStorage/sessionStorage

## Tech Stack

- **React 18** + **TypeScript**
- **Zod** for form validation
- **Vite** for fast development
- **lucide-react** for icons
- **date-fns** for time formatting

## Demo Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@drukforum.bt | Admin1234 | Admin |
| paro@example.bt | Paro1234! | User |
| art@example.bt | Artist123! | User |

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── AuthModal.tsx      # Login & Register modal
│   ├── Navbar.tsx         # Navigation with category tabs
│   ├── PostCard.tsx       # Post preview card
│   ├── PostModal.tsx      # Full post view with comments
│   └── NewPostModal.tsx   # Create new post form
├── store/
│   ├── AuthContext.tsx    # Authentication state & actions
│   └── PostsContext.tsx   # Posts state & actions
├── lib/
│   ├── schemas.ts         # Zod validation schemas
│   └── storage.ts         # LocalStorage helpers & seed data
├── types/
│   └── index.ts           # TypeScript interfaces
├── App.tsx                # Main application layout
├── main.tsx               # Entry point
└── index.css              # Global styles & design tokens
```

## Design

The forum uses a rich dark aesthetic with:
- **Cinzel** display font for headings (evokes classical heritage)
- **Source Serif 4** for body text (elegant readability)
- **Gold & Crimson** color palette inspired by Bhutanese architecture
- Smooth animations and micro-interactions

---

*Tashi Delek — May this forum serve the Gross National Happiness of all Bhutanese people.*
