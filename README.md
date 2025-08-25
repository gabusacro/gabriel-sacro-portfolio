# Gabriel Sacro - Portfolio Website

A professional, premium portfolio website built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion. Features a modern dark theme with smooth animations and responsive design.

## 🚀 Features

- **Modern Design**: Clean, professional Envato-style aesthetic
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Smooth Framer Motion transitions and interactions
- **Performance**: Optimized with Next.js 14 App Router
- **TypeScript**: Full type safety and better development experience
- **Contact Form**: Supabase-powered contact form (ready for integration)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS with custom theme
- **Animations**: Framer Motion
- **Backend**: Supabase (ready for integration)
- **Deployment**: Vercel-ready
- **Fonts**: Poppins (headings), Inter (body text)

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with Navbar & Footer
│   ├── page.tsx        # Homepage with all sections
│   └── globals.css     # Global styles and fonts
├── components/         # Reusable UI components
│   ├── Navbar.tsx     # Navigation component
│   ├── Hero.tsx       # Hero section
│   ├── About.tsx      # About section
│   ├── Projects.tsx   # Projects showcase
│   ├── Services.tsx   # Services offered
│   ├── Contact.tsx    # Contact form
│   └── Footer.tsx     # Footer component
└── lib/               # Utilities and configurations
    ├── theme.ts       # Design system and theme
    └── supabaseClient.ts # Supabase configuration
```

## 🎨 Design System

- **Colors**: Dark theme with purple (#7c3aed) and teal (#14b8a6) accents
- **Typography**: Poppins for headings, Inter for body text
- **Spacing**: Consistent spacing system using TailwindCSS
- **Shadows**: Soft, modern shadows for depth
- **Animations**: Smooth hover effects and page transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gabriel-sacro-portfolio.git
   cd gabriel-sacro-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Sections

### Hero Section
- Name and tagline
- Call-to-action buttons
- Animated background elements

### About Section
- Personal values and approach
- Skills and technologies
- Professional background

### Projects Section
- Featured project showcase
- Technology tags
- Demo and GitHub links (ready for Vercel subdomains)

### Services Section
- UI/UX Design
- Frontend Development
- Landing Pages
- Detailed feature lists

### Contact Section
- Contact form with all required fields
- Company, project type, and budget options
- Contact information and social links

## 🔧 Customization

### Colors
Update the theme in `src/lib/theme.ts` to match your brand colors.

### Content
- Update personal information in each component
- Replace placeholder project data in `Projects.tsx`
- Modify services in `Services.tsx`
- Update contact information in `Contact.tsx`

### Fonts
The project uses Google Fonts (Poppins and Inter). You can change these in `src/app/globals.css`.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy
4. Add your environment variables in Vercel dashboard

### Other Platforms
The project is compatible with any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 📊 Performance

- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for all metrics
- **Bundle Size**: Optimized with Next.js tree shaking
- **Images**: Ready for Next.js Image optimization

## 🤝 Contributing

This is a personal portfolio project, but if you find any bugs or have suggestions, feel free to open an issue.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: hello@gabrielsacro.dev
- **Portfolio**: [gabrielsacro.dev](https://gabrielsacro.dev)

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
