# AI Breast Cancer Detection Website

A modern, professional, and responsive website for an AI Breast Cancer Detection product built with Next.js, TypeScript, Tailwind CSS, Three.js, and Framer Motion.

## Features

- 🎨 **Modern Design**: Beautiful pink and white theme
- 🎭 **Animations**: Smooth animations and transitions using Framer Motion
- 🎯 **3D Visualizations**: Interactive Three.js 3D elements
- 📊 **Interactive Charts**: Statistics visualization using Chart.js
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop
- ⚡ **Performance**: Fast-loading and optimized for SEO
- 🎪 **Interactive Sections**:
  - Hero section with 3D visualization
  - Features showcase
  - Step-by-step "How It Works" guide
  - Demo section
  - Statistics with interactive charts
  - Testimonials from healthcare professionals
  - Professional footer

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **3D Graphics**: Three.js with @react-three/fiber and @react-three/drei
- **Animations**: Framer Motion
- **Charts**: Chart.js with react-chartjs-2

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI globally:
```bash
npm i -g vercel
```

2. Run the deployment command:
```bash
vercel
```

3. Follow the prompts to deploy your project.

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect it's a Next.js project and configure the build settings
4. Click "Deploy" and your site will be live!

### Option 3: Deploy via GitHub Integration

1. Push your code to a GitHub repository
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and deploy automatically

The deployment will be live at a URL like: `https://your-project-name.vercel.app`

## Project Structure

```
├── app/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.tsx       # Navigation bar with theme toggle
│   │   ├── Hero.tsx         # Landing hero section
│   │   ├── Features.tsx     # Features showcase
│   │   ├── HowItWorks.tsx   # Step-by-step process
│   │   ├── Demo.tsx         # Interactive demo section
│   │   ├── Statistics.tsx   # Charts and statistics
│   │   ├── Testimonials.tsx # User testimonials
│   │   ├── Footer.tsx       # Footer with links
│   │   ├── AIVisualization.tsx # Three.js 3D component
│   │   ├── Button.tsx       # Reusable button component
│   │   └── Card.tsx         # Reusable card component
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
└── public/                  # Static assets
```

## Key Components

### Three.js Visualization
Interactive 3D sphere visualization that adapts to the current theme, demonstrating the AI technology.

### Statistics Section
Interactive charts showing:
- Detection accuracy by cancer stage
- Cases detected over time
- Results distribution (true/false positives/negatives)

### Responsive Design
All components are fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## Customization

### Colors
The theme colors can be customized in `app/globals.css`:
- Light mode: Pink and white palette
- Dark mode: Pink and black palette with complementary shades

### Content
All content (features, statistics, testimonials) can be easily updated in their respective component files.

## SEO Optimization

- Semantic HTML structure
- Meta tags in layout.tsx
- Open Graph tags for social sharing
- Descriptive alt texts
- Proper heading hierarchy

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Support

For questions or support, please contact the development team.