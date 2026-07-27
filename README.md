# Korone - React Application

A modern React application built with Vite, converted from a static HTML website.

## Features

- React 18+ with Hooks
- Vite for fast development and building
- React Router for navigation
- Responsive design
- Cloudflare Turnstile integration for form security
- Modern component-based architecture

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
project/
├── src/
│   ├── assets/          # Static assets
│   ├── components/      # Reusable React components
│   ├── pages/           # Page components
│   ├── styles/          # CSS stylesheets
│   ├── App.jsx          # Main app component with router
│   ├── main.jsx         # React entry point
│   └── router.jsx       # Router configuration
├── public/              # Public assets (served as-is)
│   ├── img/            # Images
│   └── UnsecuredContent/ # Videos and thumbnails
├── index.html          # HTML entry point for Vite
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## Components

### Core Components

- **Background**: Full-screen background image
- **Navbar**: Navigation bar with logo, support link, and login button
- **LandingCenter**: Main landing content with Korone image
- **SignupPanel**: User registration form with Discord integration
- **VideoFooter**: Promotional video section
- **LoginModal**: Modal dialog for user login
- **RobotCheckOverlay**: Cloudflare Turnstile verification overlay
- **CopyrightFooter**: Fixed footer with copyright information

### Pages

- **LandingPage**: Main landing page combining all components

## Technologies Used

- React 18
- React Router DOM 6
- Vite
- Bootstrap 5 (via CDN)
- Bootstrap Icons (via CDN)
- Google Fonts (Source Sans Pro)
- Cloudflare Turnstile

## Development Notes

- The application uses React Hooks for state management
- Cloudflare Turnstile integration is preserved for form security
- All styles are maintained from the original design
- Responsive design is fully functional
- All assets are properly imported and served

## License

© 2026 Korone. Not affiliated with Roblox Corporation.
