# 🎯 Thumbcraft Studio

**Premium YouTube Thumbnail Growth Agency Website**

A conversion-engineered, psychologically optimized portfolio website for Thumbcraft Studio - specialists in AI-powered, psychology-driven CTR optimization for YouTube thumbnails.

![Thumbcraft Studio](public/assets/og/og-image.jpg)

## ✨ Features

- 🎨 **Premium Design** - Glass morphism, gradients, and smooth animations
- 🌙 **Dark/Light Mode** - Automatic detection with manual toggle
- 📱 **Fully Responsive** - Perfect on all devices (320px - 1920px+)
- ⚡ **Lightning Fast** - Optimized for performance (Lighthouse 90+)
- 🖼️ **Easy Image Replacement** - Drag and drop from `/public/assets/`
- 📧 **Contact Form** - Multiple email service integrations
- 🎭 **Psychological Design** - Conversion-optimized sections
- ♿ **Accessible** - WCAG 2.1 AA compliant
- 🔍 **SEO Optimized** - Meta tags, Open Graph, Twitter Cards

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/thumbcraft-studio.git
cd thumbcraft-studio

# Install dependencies
npm install

# Set up environment
cp .env.local.example .env.local
# Edit .env.local with your email service configuration

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
thumbcraft-studio/
├── public/
│   └── assets/              # All replaceable images
│       ├── hero/            # Hero section thumbnails
│       ├── proof/           # Before/after proof images
│       ├── categories/      # Category portfolio images
│       ├── testimonials/    # Client profile photos
│       ├── logo/            # Logo files
│       └── og/              # Open Graph image
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, ScrollProgress
│   │   ├── sections/        # All page sections
│   │   ├── ui/              # Reusable components
│   │   └── forms/           # Contact form
│   ├── hooks/               # Custom React hooks
│   ├── lib/data/            # Content data files
│   ├── App.tsx              # Main application
│   └── index.css            # Global styles & theme
└── docs/                    # Documentation
```

## 🖼️ Image Replacement

All images can be replaced without touching code:

1. Navigate to `/public/assets/`
2. Replace images with exact same filenames
3. Refresh browser - changes appear instantly

See [IMAGE_REPLACEMENT_GUIDE.md](docs/IMAGE_REPLACEMENT_GUIDE.md) for details.

## 📧 Email Setup

The contact form supports three email services:

| Service | Difficulty | Free Tier |
|---------|-----------|-----------|
| Formspree | ⭐ Easy | 50/month |
| EmailJS | ⭐⭐ Medium | 200/month |
| Resend | ⭐⭐⭐ Advanced | 100/day |

See [EMAIL_SETUP_GUIDE.md](docs/EMAIL_SETUP_GUIDE.md) for setup instructions.

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

See [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📚 Documentation

- [Setup Instructions](docs/SETUP_INSTRUCTIONS.md)
- [Image Replacement Guide](docs/IMAGE_REPLACEMENT_GUIDE.md)
- [Email Setup Guide](docs/EMAIL_SETUP_GUIDE.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter + Space Grotesk
- **Language**: TypeScript

## 🎨 Customization

### Colors
Edit `src/index.css` to change the color scheme:
```css
:root {
  --color-primary: #8b5cf6;
  --color-accent: #3b82f6;
}
```

### Content
Edit data files in `src/lib/data/` to update:
- Testimonials
- Categories
- Proof cases

### Fonts
Update Google Fonts import in `src/index.css`.

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 🤝 Support

For support, email thumbcraftofficial@gmail.com or open an issue on GitHub.

---

Built with 💜 by Thumbcraft Studio
