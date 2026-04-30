# Setup Instructions

## Prerequisites

- **Node.js**: 18.0+ (recommended: 20.x)
- **npm**: 9.0+ or **yarn**: 1.22+
- **Git**: Latest version

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/thumbcraft-studio.git
cd thumbcraft-studio

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your configuration

# 4. Start development server
npm run dev

# 5. Open browser
# Navigate to http://localhost:5173
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

```bash
# Formspree (Recommended - Easiest setup)
NEXT_PUBLIC_FORMSPREE_ID=xvgpkdwq

# EmailJS
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxx

# Resend API
RESEND_API_KEY=re_xxx
RESEND_FROM_EMAIL=hello@yourdomain.com
RESEND_TO_EMAIL=your@email.com
```

## Image Replacement

All images are located in `/public/assets/`. Simply replace images with the same filename:

1. Navigate to the appropriate folder in `/public/assets/`
2. Replace images keeping exact same filenames
3. Refresh your browser

See `IMAGE_REPLACEMENT_GUIDE.md` for detailed instructions.

## Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
thumbcraft-studio/
├── public/assets/          # All user-replaceable images
├── src/
│   ├── components/
│   │   ├── layout/         # Navbar, Footer, ScrollProgress
│   │   ├── sections/       # All page sections
│   │   ├── ui/             # Reusable UI components
│   │   └── forms/          # Contact form
│   ├── hooks/              # Custom React hooks
│   ├── lib/
│   │   ├── data/           # Content data files
│   │   └── utils.ts        # Utility functions
│   ├── App.tsx             # Main application
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
└── docs/                   # Documentation
```

## Common Issues

### Images not loading
- Ensure images are in `/public/assets/` folder
- Check filename case sensitivity
- Verify image format (JPG, PNG, WebP)

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors: `npx tsc --noEmit`
- Clear cache: `rm -rf node_modules/.vite`

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check if dark mode class is applied correctly
- Clear browser cache
