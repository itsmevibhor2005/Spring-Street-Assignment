# Spring Street - Frontend

A modern, animated frontend for Spring Street - a global investing platform built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Home Page**: Hero section, stats, features grid, and CTA with smooth animations
- **Products Page**: Grid of investment products with hover effects
- **Product Detail Page**: Detailed product view with performance charts and asset allocation
- **FAQ Page**: Expandable FAQ section
- **Contact Page**: Contact form and information
- **Smooth Animations**: Powered by Framer Motion for modern UI/UX
- **Responsive Design**: Works on all screen sizes
- **Dark Theme**: Beautiful dark theme with gradient accents

## Tech Stack

- **Next.js 16**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animations
- **Lucide React**: Icons
- **Recharts**: Charts and data visualization

## Getting Started

### Installation

First, install the dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
app/
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   └── Footer.tsx          # Footer component
├── products/
│   ├── page.tsx            # Products list page
│   └── [slug]/
│       └── page.tsx        # Product detail page
├── faq/
│   └── page.tsx            # FAQ page
├── contact/
│   └── page.tsx            # Contact page
├── globals.css             # Global styles
├── layout.tsx              # Root layout
└── page.tsx                # Home page
```

## License

MIT
