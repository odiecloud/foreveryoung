# Frontend Setup Guide

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional, uses defaults if not provided):
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

Server will run on http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Build Structure

```
src/
├── components/        # Reusable components (Header, Footer, TourCard, etc.)
├── pages/            # Page components for routes
├── layouts/          # Layout wrappers (MainLayout)
├── hooks/            # Custom React hooks
├── utils/            # Utility functions and API client
├── styles/           # Global CSS (Tailwind)
├── App.jsx           # Main app component with routes
└── main.jsx          # Entry point

public/
└── images/           # Image assets (copy your images here)
```

## Styling

The project uses **Tailwind CSS** for styling with custom configuration:

- Primary color: `sky-500` (#0ea5e9)
- Secondary colors: `blue-600`, `blue-700`
- Font: Inter

All components use Tailwind classes. No separate CSS files needed except globals.css.

## API Integration

The frontend connects to the backend API at `http://localhost:5000` (configurable via `.env`).

All API calls use the client in `src/utils/api.js`.

## Pages and Routes

All main routes are in React Router:
- `/` - Home
- `/solutions` - Solutions
- `/tours` - Tours
- `/travel` - Travel
- `/calendar` - Calendar
- `/membership` - Membership
- `/about` - About
- `/contact` - Contact
- `/blog` - Blog
- `/resources` - Resources
- `/create-your-own-tour` - Create Tour
- `/become-an-advisor` - Advisor
- `/opportunities` - Opportunities
- `/login` - Login
- `/register` - Register
- `/privacy` - Privacy
- `/terms` - Terms
- `/disclaimers` - Disclaimers

## Important Notes

- All images are placeholders. Replace with actual tour/destination images.
- The contact form currently logs data to console. Connect to backend API to persist.
- Authentication is ready for integration with backend JWT.
- Responsive design works from mobile (320px) to desktop (1920px+).
