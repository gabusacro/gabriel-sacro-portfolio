export const data = {
  // Personal Information
  personal: {
    name: "Gabriel Sacro",
    title: "UI/UX Designer & Frontend Developer",
    tagline: "Creative UI/UX Designer & Frontend Developer — crafting smooth, modern, and responsive web experiences.",
    location: "Philippines",
    email: "gabu.sacro@gmai.com",
    brand: "UI/UX"
  },

  // Hero Section Content
  hero: {
    ctaButtons: {
      primary: "View My Work",
      secondary: "Get In Touch"
    },
    scrollIndicator: {
      text: "Scroll to explore"
    }
  },

  // About Me Information
  about: {
    education: "Bachelor of Science in Computer Science",
    experience: "10+ years Online VA Freelancer, 5+ years in web development",
    focus: "SEO and Modern UI/UX and responsive design",
    personality: {
      creative: "Always thinking outside the box",
      detail: "Pixel-perfect attention to detail",
      collaborative: "Great team player and communicator",
      learning: "Constantly learning new technologies"
    }
  },

  // Featured Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern, responsive e-commerce solution with advanced filtering, cart management, and payment integration.",
      technologies: ["Next.js", "TypeScript", "TailwindCSS", "Stripe"],
      demoLink: "#",
      category: "Full-Stack"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Intuitive task management with drag-and-drop functionality, real-time updates, and team collaboration features.",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      demoLink: "#",
      category: "Full-Stack"
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A stunning portfolio website showcasing creative work with smooth animations and modern design principles.",
      technologies: ["Next.js", "Framer Motion", "TailwindCSS"],
      demoLink: "#",
      category: "Frontend"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Beautiful weather application with location-based forecasts, interactive charts, and real-time data updates.",
      technologies: ["React", "Chart.js", "Weather API", "Geolocation"],
      demoLink: "#",
      category: "Frontend"
    },
    {
      id: 5,
      title: "Social Media Dashboard",
      description: "Comprehensive analytics dashboard for social media management with data visualization and reporting tools.",
      technologies: ["Vue.js", "D3.js", "Node.js", "PostgreSQL"],
      demoLink: "#",
      category: "Full-Stack"
    },
    {
      id: 6,
      title: "Mobile App Design",
      description: "Complete UI/UX design for a fitness tracking mobile application with user research and prototyping.",
      technologies: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      demoLink: "#",
      category: "UI/UX"
    }
  ],

  // Project Categories
  projectCategories: {
    "Full-Stack": {
      description: "Complete web applications with frontend and backend",
      color: "blue"
    },
    "Frontend": {
      description: "User interface and user experience focused",
      color: "green"
    },
    "UI/UX": {
      description: "Design and user experience solutions",
      color: "purple"
    }
  },

  // Services Offered
  services: [
    {
      title: "UI/UX Design",
      description: "User-centered design solutions with research, wireframing, and prototyping",
      pricing: "Starting at $500",
      duration: "2-4 weeks",
      deliverables: ["Wireframes", "Prototypes", "Design System", "User Research"]
    },
    {
      title: "Frontend Development",
      description: "Modern, responsive web applications using cutting-edge technologies",
      pricing: "Starting at $800",
      duration: "3-6 weeks",
      deliverables: ["Responsive Website", "Mobile Optimization", "Performance Optimization", "SEO Setup"]
    },
    {
      title: "Landing Pages",
      description: "High-converting landing pages optimized for user experience and conversion",
      pricing: "Starting at $300",
      duration: "1-2 weeks",
      deliverables: ["Landing Page", "Conversion Optimization", "Analytics Setup", "A/B Testing"]
    },
    {
      title: "Consulting",
      description: "Expert advice on design systems, user experience, and development strategies",
      pricing: "$100/hour",
      duration: "Flexible",
      deliverables: ["Strategy Document", "Technical Review", "Implementation Plan", "Ongoing Support"]
    }
  ],

  // Skills Organized by Category
  skills: {
    design: [
      "UI/UX Design",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Figma",
      "Adobe XD"
    ],
    development: [
      "Frontend Development",
      "React",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Responsive Design"
    ],
    tools: [
      "Framer Motion",
      "Git",
      "VS Code",
      "Chrome DevTools",
      "Postman"
    ]
  },

  // Navigation Items
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' }
  ],

  // Social Media Links
  social: [
    {
      name: "Email",
      href: "mailto:hello@gabrielsacro.dev",
      icon: "email",
      color: "purple",
      username: "hello@gabrielsacro.dev"
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/yourusername",
      icon: "linkedin", 
      color: "blue",
      username: "@yourusername"
    },
    {
      name: "GitHub",
      href: "https://github.com/yourusername",
      icon: "github",
      color: "green",
      username: "@yourusername"
    },
    {
      name: "Dribbble",
      href: "https://dribbble.com/yourusername",
      icon: "dribbble",
      color: "pink",
      username: "@yourusername"
    }
  ],

  // Contact Information
  contact: {
    email: "hello@gabrielsacro.dev",
    location: "Philippines",
    timezone: "GMT+8 (Philippine Time)",
    responseTime: "Within 24 hours",
    businessHours: "Monday - Friday, 9:00 AM - 6:00 PM",
    languages: ["English", "Filipino"],
    whyChoose: [
      "Fast turnaround times",
      "Clear communication", 
      "Ongoing support",
      "Quality guaranteed"
    ]
  },

  // Contact Form Fields
  contactForm: {
    fields: [
      {
        name: "name",
        label: "Name",
        placeholder: "Your full name",
        type: "text",
        required: true
      },
      {
        name: "email",
        label: "Email",
        placeholder: "your@email.com",
        type: "email",
        required: true
      },
      {
        name: "company",
        label: "Company",
        placeholder: "Your company (optional)",
        type: "text",
        required: false
      },
      {
        name: "projectType",
        label: "Project Type",
        placeholder: "Select project type",
        type: "select",
        options: ["ui-ux-design", "frontend-development", "landing-page", "full-stack", "other"],
        required: true
      },
      {
        name: "budget",
        label: "Budget Range",
        placeholder: "Select budget range",
        type: "select",
        options: ["under-5k", "5k-10k", "10k-25k", "25k-50k", "over-50k", "discuss"],
        required: true
      },
      {
        name: "message",
        label: "Message",
        placeholder: "Tell me about your project...",
        type: "textarea",
        required: true
      }
    ],
    submitButton: "Send Message",
    successMessage: "Thank you! Your message has been sent successfully.",
    errorMessage: "Oops! Something went wrong. Please try again."
  },

  // Newsletter
  newsletter: {
    title: "Stay Updated",
    description: "Get notified about new projects, design tips, and industry insights.",
    placeholder: "Enter your email",
    button: "Subscribe",
    successMessage: "Successfully subscribed!",
    errorMessage: "Subscription failed. Please try again."
  },

  // Footer Links
  footerSections: [
    {
      title: "Navigation",
      links: [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Services", href: "#services" },
        { name: "Contact", href: "#contact" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "UI/UX Design", href: "#services" },
        { name: "Frontend Development", href: "#services" },
        { name: "Landing Pages", href: "#services" },
        { name: "Consulting", href: "#contact" }
      ]
    }
  ],

  // Legal
  legal: {
    copyright: "Gabriel Sacro. All rights reserved.",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" }
    ]
  },

  // Business Information
  business: {
    companyName: "Gabriel Sacro Design",
    founded: "2021",
    specialties: ["UI/UX Design", "Frontend Development", "Web Design"],
    clients: ["Startups", "Small Businesses", "Entrepreneurs", "Agencies"],
    certifications: ["Google UX Design", "Meta Frontend Development"],
    awards: ["Best Portfolio 2024", "Design Excellence Award"]
  }
}
