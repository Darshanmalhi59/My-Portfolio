/**
 * Darshan Malhi (Dashu Raja) - Portfolio Master Data Store
 * Pure Vanilla JS Data Object containing all project, skill, service, blog, and credential datasets.
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Darshan Malhi",
    nickname: "Dashu Raja",
    title: "Frontend Developer & Creative UI Engineer",
    roles: [
      "Frontend Developer",
      "JavaScript Specialist",
      "UI/UX Craftsman",
      "Creative Web Designer",
      "Responsive Web Architect"
    ],
    experienceYears: "2+",
    location: "Pakistan",
    phone: "03363924510",
    phoneInternational: "+92 336 3924510",
    email: "darshanmalhi59@gmail.com",
    whatsappUrl: "https://wa.me/923363924510?text=Hi%20Darshan,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!",
    status: "Available for New Projects",
    bioShort: "I build modern, interactive, and high-performance web experiences that turn complex designs into seamless digital products.",
    bioLong: "I am a dedicated Frontend Developer passionate about bridging the gap between imaginative UI/UX design and rock-solid technical execution. With mastery in semantic HTML5, modern CSS3 animations, and ES6+ JavaScript, I craft web applications that are blisteringly fast, responsive on all devices, and visually unforgettable. I believe in clean code, accessible web design, and continuous learning.",
    github: "https://github.com/Darshanmalhi59",
    githubRepo: "https://github.com/Darshanmalhi59/My-Portfolio",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com"
  },

  stats: [
    { number: 25, suffix: "+", label: "Completed Projects", description: "Successfully built and deployed" },
    { number: 15, suffix: "+", label: "Technologies Mastered", description: "From core DOM to modern CSS & APIs" },
    { number: 10, suffix: "K+", label: "Lines of Clean Code", description: "Hand-crafted semantic code" },
    { number: 100, suffix: "%", label: "Client Satisfaction", description: "Responsive & pixel-perfect delivery" }
  ],

  skills: {
    frontend: [
      { name: "HTML5 & Semantic Markup", percent: 95, icon: "🌐", category: "Structure & Accessibility", desc: "Writing accessible, semantic, and SEO-friendly document structures using HTML5 tags. Ensures flawless browser parsing and top search ranking." },
      { name: "CSS3, Grid & Flexbox Mastery", percent: 92, icon: "🎨", category: "Modern Layout Architecture", desc: "Expertise in modern CSS layout engines (Flexbox & CSS Grid), fluid clamp typography, CSS variables, and responsive design systems." },
      { name: "JavaScript (ES6+ / Modern JS)", percent: 88, icon: "⚡", category: "Core Logic & Algorithms", desc: "Building dynamic, reactive single-page user experiences using vanilla ES6+ (Async/Await, Fetch API, DOM manipulation, and state management)." },
      { name: "Mobile-First Responsive UI", percent: 96, icon: "📱", category: "Adaptive Screen Engineering", desc: "Designing mobile-first architectures tested on 320px smartphones, tablets, laptops, and 4K monitors with zero horizontal overflow." },
      { name: "Glassmorphism & Micro-Animations", percent: 94, icon: "✨", category: "Motion & UI Trends", desc: "Crafting premium dark UI aesthetics using backdrop-filter blur, luminous gradient borders, 3D tilt interactions, and 60 FPS transitions." },
      { name: "Web Performance & SEO Optimization", percent: 90, icon: "🚀", category: "Core Web Vitals & Speed", desc: "Optimizing Core Web Vitals (LCP, FID, CLS) to achieve 95+ Lighthouse scores with lazy-loading, asset minification, and structured schema." }
    ],
    styling: [
      { name: "CSS Grid & Flexbox Deep Dive", percent: 95, icon: "📐", category: "Complex Layouts", desc: "Mastery over subgrid, auto-fit/auto-fill columns, multi-axis alignments, and container queries for dynamic card arrangements." },
      { name: "Keyframe Motion & CSS Hardware Acceleration", percent: 90, icon: "🎬", category: "GPU Motion", desc: "Designing buttery smooth GPU-accelerated keyframe animations, glowing pulse badges, and shimmer effects with zero layout thrashing." },
      { name: "Glassmorphism & Frosted Acrylic Systems", percent: 94, icon: "💎", category: "Aesthetic Elevation", desc: "Layered semi-transparent cards with multi-stop radial highlights and border gradients that adapt seamlessly between dark and light themes." },
      { name: "CSS Custom Variables Theming Engine", percent: 92, icon: "🌗", category: "Theme Engineering", desc: "Centralized design token architecture allowing instant switching between cyber dark and porcelain light modes with local memory." },
      { name: "Fluid Typography & Responsive Clamp Sizing", percent: 95, icon: "🔤", category: "Scale Harmony", desc: "Dynamic mathematical scaling of font sizes and margins from 320px to 4K displays without breaking layouts." }
    ],
    tools: [
      { name: "Git & GitHub Version Control", percent: 88, icon: "🔀", category: "Collaboration Workflow", desc: "Branching strategies, semantic commits, code reviews, and automated deployment to GitHub Pages, Vercel, and Netlify." },
      { name: "VS Code & Chrome DevTools Profiling", percent: 92, icon: "💻", category: "Tooling & Debugging", desc: "Performance profiling, network waterfall audits, CSS reflow inspection, memory leak diagnostics, and rapid prototyping." },
      { name: "Core Web Vitals & Speed Tuning", percent: 90, icon: "⚡", category: "Performance Audit", desc: "Sub-second load times via asset compression, SVG sprite optimization, script deferrals, and elimination of render-blocking CSS." },
      { name: "On-Page SEO & Accessibility (WCAG AA)", percent: 89, icon: "🔍", category: "Search & Standards", desc: "Semantic heading trees, aria-labels, descriptive meta tags, OpenGraph previews, and keyboard navigation compliance." },
      { name: "Figma to Code Pixel-Perfect Conversion", percent: 94, icon: "🎯", category: "Design Handoff", desc: "1:1 fidelity translation of Figma and Adobe XD prototypes into clean, modular, and maintainable HTML/CSS code." }
    ]
  },

  technologies: [
    { name: "HTML5", icon: "🌐", level: "Expert", desc: "Semantic, accessible web architecture" },
    { name: "CSS3", icon: "🎨", level: "Expert", desc: "Custom animations, Grid, Flexbox & glassmorphism" },
    { name: "JavaScript", icon: "⚡", level: "Advanced", desc: "ES6+, Async, DOM manipulation & algorithms" },
    { name: "Git", icon: "🔀", level: "Advanced", desc: "Version control, branching & collaboration" },
    { name: "GitHub", icon: "🐙", level: "Advanced", desc: "Open-source repositories & CI/CD deployment" },
    { name: "Figma", icon: "📐", level: "Intermediate", desc: "UI design, prototyping & pixel-perfect assets" },
    { name: "VS Code", icon: "💻", level: "Expert", desc: "Advanced extensions, debugging & productivity" },
    { name: "Web APIs", icon: "🔌", level: "Advanced", desc: "RESTful fetch, JSON, LocalStorage & Canvas" },
    { name: "SEO", icon: "🚀", level: "Advanced", desc: "Meta tags, schema markup & fast load optimization" }
  ],

  services: [
    {
      id: "web-development",
      icon: "💻",
      title: "Custom Web Development",
      description: "Building fast, dynamic, and scalable websites from scratch using clean HTML5, CSS3, and JavaScript. Zero third-party bloat guarantees sub-second load times and 100/100 Lighthouse scores.",
      features: ["Custom Architecture", "Zero Dependency Bloat", "SEO Optimized", "High Speed Performance"]
    },
    {
      id: "frontend-engineering",
      icon: "⚡",
      title: "Frontend Development & State Logic",
      description: "Crafting interactive single-page interfaces with rich micro-animations, reactive DOM state management, dynamic client-side filtering, form validation wizards, and seamless REST API data integrations.",
      features: ["Component-Based Logic", "Async Data Integration", "Micro-Interactions", "Fluid Transitions"]
    },
    {
      id: "figma-to-code",
      icon: "🎯",
      title: "Figma to Pixel-Perfect Code",
      description: "Translating design mockups from Figma, Adobe XD, or Sketch into 100% accurate, responsive code with exact typography scales, gradient angles, and layout spacing tokens.",
      features: ["1:1 Design Fidelity", "Responsive Across Breakpoints", "Accessible Tags", "Clean CSS Structure"]
    },
    {
      id: "responsive-design",
      icon: "📱",
      title: "Responsive & Mobile-First UI",
      description: "Ensuring your website looks and feels astonishing on smartphones, tablets, laptops, and ultra-wide displays with touch-friendly navigation and zero horizontal scroll bugs.",
      features: ["Mobile Touch Friendly", "Fluid Typography", "Adaptive Layouts", "Retina Asset Support"]
    },
    {
      id: "performance-optimization",
      icon: "🚀",
      title: "Speed & Performance Optimization",
      description: "Supercharging load speeds, minimizing asset sizes, and optimizing Core Web Vitals (LCP, FID, CLS) for maximum search ranking and visitor conversion rates.",
      features: ["Lazy Loading", "Asset Compression", "Reflow Elimination", "95+ Lighthouse Score"]
    },
    {
      id: "maintenance-support",
      icon: "🛠️",
      title: "Website Maintenance & Support",
      description: "Regular updates, bug fixing, cross-browser compatibility patches (Safari, Chrome, Edge), theme additions, and feature expansions with 24/7 rapid response.",
      features: ["Cross-Browser Fixes", "Content Updates", "Security Checkups", "24/7 Rapid Response"]
    }
  ],

  workflow: [
    {
      step: "01",
      title: "Discover & Research",
      tagline: "Understanding the Vision",
      description: "Analyzing project goals, audience persona, technical scope, and competitive benchmarks to lay a bulletproof foundation.",
      details: ["Client Requirement Gathering", "User Persona Analysis", "Technical Feasibility Study", "Project Roadmap Mapping"]
    },
    {
      step: "02",
      title: "Wireframe & Plan",
      tagline: "Architecture & Flow",
      description: "Mapping out content hierarchy, information architecture, navigation paths, and component structure.",
      details: ["Sitemap Planning", "Low-Fidelity Layouts", "State & Data Flow Design", "Design System Tokens"]
    },
    {
      step: "03",
      title: "UI & Visual Design",
      tagline: "Aesthetics & Glassmorphism",
      description: "Crafting modern, glowing, glassmorphic interfaces with curated typography, harmonious palettes, and micro-interactions.",
      details: ["Color Palette Selection", "Fluid Typography Hierarchy", "Interactive Micro-Animation Mockups", "Responsive Breakpoint Layouts"]
    },
    {
      step: "04",
      title: "Code & Development",
      tagline: "Clean, Semantic Execution",
      description: "Writing hand-crafted, modular HTML5, modern CSS3, and ES6+ JavaScript with zero bloat and maximum performance.",
      details: ["Semantic HTML5 Markup", "Modern CSS Flex/Grid Styles", "Modular ES6+ JavaScript Logic", "Interactive Dynamic Features"]
    },
    {
      step: "05",
      title: "Test & Quality Assurance",
      tagline: "Refining Perfection",
      description: "Rigorous testing across browsers (Chrome, Safari, Firefox, Edge), devices (320px to 4K), performance metrics, and accessibility.",
      details: ["Cross-Browser Testing", "Multi-Device Responsiveness", "Lighthouse & SEO Audit", "Accessibility (a11y) Check"]
    },
    {
      step: "06",
      title: "Deploy & Launch",
      tagline: "Taking It Live",
      description: "Configuring hosting, domain names, SSL certificates, cache optimization, and post-launch performance monitoring.",
      details: ["GitHub Pages / Netlify / Vercel Deploy", "SSL & Domain Setup", "SEO Indexing & Sitemap Submission", "Post-Launch Performance Monitoring"]
    }
  ],

  projects: [
    {
      id: "school-edu-portal",
      title: "Modern School & College Educational Portal",
      category: "websites",
      featured: true,
      tag: "Featured Academic Platform",
      badgeColor: "cyan",
      shortDesc: "A complete responsive academic platform featuring interactive admission forms, course portals, faculty directories, and notice boards.",
      fullDesc: "Designed and engineered an all-in-one educational web portal tailored for modern academic institutions. Includes live course catalogs, interactive fee calculators, dynamic event calendars, downloadable syllabi, and accessible admission registration forms with instant validation.",
      technologies: ["HTML5", "CSS3 Grid", "JavaScript ES6+", "LocalStorage API", "99/100 PageSpeed"],
      imagePath: "assets/images/edu-portal.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Building a complex multi-page educational system with dynamic course filtering and registration without any heavy framework, maintaining sub-second load times.",
      solution: "Developed modular JavaScript state managers for instant search and category filtering, coupled with pure CSS custom properties for instant light/dark mode switching.",
      metrics: { speed: "99/100", responsiveness: "100%", pages: "8+ Views" }
    },
    {
      id: "lux-agency-landing",
      title: "Nexus Digital - Creative Agency Landing Page",
      category: "landing-pages",
      featured: true,
      tag: "Ultra-Premium Landing Page",
      badgeColor: "violet",
      shortDesc: "A futuristic agency website with 3D tilt cards, dark glassmorphic surfaces, magnetic buttons, and dynamic case study showcases.",
      fullDesc: "Crafted for a high-end digital agency to showcase their design and development portfolio. Featuring smooth parallax scrolling, interactive service hover reveals, animated client counter milestones, and interactive proposal request wizards.",
      technologies: ["Modern CSS3", "Canvas Particles", "IntersectionObserver", "3D Transforms", "60 FPS Motion"],
      imagePath: "assets/images/agency-landing.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Creating smooth, GPU-accelerated micro-animations and glowing particle canvas effects without causing layout thrashing or battery drain on mobile devices.",
      solution: "Employed requestAnimationFrame throttled canvas loops, CSS transform3d hardware acceleration, and touch-disabled particle density reduction on small screens.",
      metrics: { speed: "98/100", conversionRate: "+42%", animations: "60 FPS" }
    },
    {
      id: "crypto-finance-dashboard",
      title: "PulseFin - Real-Time Crypto & Stock Dashboard",
      category: "javascript",
      featured: true,
      tag: "Interactive Web Application",
      badgeColor: "emerald",
      shortDesc: "Interactive financial tracking dashboard featuring real-time simulated market tickers, portfolio analytics, and currency converters.",
      fullDesc: "An advanced single-page finance dashboard with simulated WebSocket live feeds, interactive canvas trend charts, watchlist management with local storage persistence, and quick currency conversions.",
      technologies: ["JavaScript ES6+", "HTML5 Canvas Charts", "Web Storage API", "Glassmorphism", "< 25KB Size"],
      imagePath: "assets/images/crypto-dashboard.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Rendering dynamic SVG/Canvas financial price graphs smoothly while updating multiple ticker price badges simultaneously.",
      solution: "Constructed a custom lightweight Canvas chart renderer in 150 lines of pure JS, eliminating the need for heavy 200KB charting libraries.",
      metrics: { chartSpeed: "16ms Render", bundleSize: "< 25KB", features: "10+ Tools" }
    },
    {
      id: "foodie-restaurant-hub",
      title: "Gourmet Haven - Luxury Restaurant Web App",
      category: "websites",
      featured: false,
      tag: "Web Experience",
      badgeColor: "amber",
      shortDesc: "Interactive dining website with digital menu filtering, table reservation system, and customer review slider.",
      fullDesc: "A mouth-watering restaurant website featuring dietary filters (Vegetarian, Vegan, Gluten-free), real-time table booking date/time picker, chef specialties carousel, and location map integration.",
      technologies: ["HTML5", "CSS3 Flexbox", "JavaScript", "Modal System", "Form Validation"],
      imagePath: "assets/images/restaurant.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Creating a seamless table reservation workflow with instant client-side date/slot conflict checks and feedback.",
      solution: "Used pure JS date parsing and local state checking with immediate animated toast feedbacks.",
      metrics: { bookings: "Instant", responsive: "100%", satisfaction: "5.0/5" }
    },
    {
      id: "taskmaster-kanban-board",
      title: "KanbanFlow - Drag & Drop Productivity Suite",
      category: "javascript",
      featured: false,
      tag: "Web App",
      badgeColor: "cyan",
      shortDesc: "Trello-inspired task management tool with drag-and-drop column sorting, task priorities, and local storage auto-save.",
      fullDesc: "Built with the native HTML5 Drag and Drop API. Users can create customizable columns, assign color-coded priority tags, set due dates, search tasks in real-time, and export their boards as JSON.",
      technologies: ["HTML5 Drag & Drop", "CSS3 Custom Variables", "ES6 Modules", "JSON Storage"],
      imagePath: "assets/images/kanban.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Handling complex drag-and-drop reordering between multiple columns while maintaining state synchronization in LocalStorage.",
      solution: "Implemented an event-driven state architecture that updates the in-memory state tree and re-renders only modified columns.",
      metrics: { loadTime: "0.2s", storage: "Auto-sync", zeroDependencies: "100%" }
    },
    {
      id: "e-commerce-product-showcase",
      title: "Aura Audio - 360° Audiophile Product Landing",
      category: "landing-pages",
      featured: false,
      tag: "E-Commerce UI",
      badgeColor: "violet",
      shortDesc: "High-converting product landing page with interactive color swatches, 360-degree image rotator, and cart drawer.",
      fullDesc: "A luxury consumer hardware landing page featuring dynamic product customization swatches, interactive sound preview player, sticky quick-buy action bar, and animated specification tables.",
      technologies: ["HTML5 Audio API", "CSS 3D Transforms", "JavaScript", "Interactive Swatches"],
      imagePath: "assets/images/audio-product.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Simulating rich 3D product inspection and instant color changes without lag.",
      solution: "Preloaded SVG layers and applied CSS hardware-accelerated transforms for instantaneous 60fps responsiveness.",
      metrics: { pageScore: "100/100", engagement: "+58%", conversion: "High" }
    },
    {
      id: "weather-forecast-pro",
      title: "SkyCast - Dynamic Atmospheric Weather Radar",
      category: "experiments",
      featured: false,
      tag: "API & Canvas",
      badgeColor: "cyan",
      shortDesc: "Weather web app featuring dynamic atmospheric particle backgrounds that change based on live weather conditions (Rain, Sun, Storm, Snow).",
      fullDesc: "An experiential weather dashboard that adapts its entire visual theme, background particle rain/snow physics, and typography based on searched city conditions.",
      technologies: ["JavaScript ES6+", "HTML5 Canvas Physics", "Open-Meteo API", "CSS Animations"],
      imagePath: "assets/images/weather-radar.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Rendering physics-based falling raindrops and blizzard particles in real time on HTML5 Canvas while fetching async weather telemetry.",
      solution: "Engineered a particle emitter engine using vector math and requestAnimationFrame with capped density for optimal performance.",
      metrics: { particles: "150+ at 60fps", precision: "Hourly Forecast", themeEngine: "Dynamic" }
    },
    {
      id: "glassmorphism-ui-kit",
      title: "Nova Glass UI - Design Component System",
      category: "ui",
      featured: false,
      tag: "Design System",
      badgeColor: "emerald",
      shortDesc: "A complete modern CSS/JS component library featuring 20+ copy-ready glassmorphic UI components, modals, and tooltips.",
      fullDesc: "An open collection of modern web components featuring glowing borders, frosted-glass acrylic cards, multi-state custom switches, accordion panels, and interactive tabs.",
      technologies: ["CSS3 Backdrop-Filter", "CSS Custom Tokens", "Vanilla JS", "Zero Framework"],
      imagePath: "assets/images/ui-kit.svg",
      liveUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      githubUrl: "https://github.com/Darshanmalhi59/My-Portfolio",
      challenge: "Ensuring backdrop-filter blur effects look stunning and remain readable across both Dark and Light background modes.",
      solution: "Tuned alpha channels with strict WCAG AA contrast compliance and fallback solid translucent colors for legacy browsers.",
      metrics: { components: "20+ Ready", accessibility: "WCAG AA", stars: "450+" }
    }
  ],

  caseStudy: {
    title: "School & Educational Portal Architecture Case Study",
    subtitle: "From Legacy Chaos to a Blazing Fast 99/100 Lighthouse Web Experience",
    summary: "How Darshan Malhi re-architected a multi-page academic institute platform into a lightweight, responsive, accessible web experience with zero framework overhead.",
    problem: "Educational institutions often struggle with heavy, slow WordPress themes loaded with 40+ plugins, resulting in 6+ second load times, broken mobile viewports, and frustrated parents trying to access admission forms.",
    research: "Analyzed over 15 school web portals in Pakistan. Identified that 84% of students and parents accessed the site on mid-range 4G smartphones, meaning heavy JavaScript bundles directly harmed usability.",
    solution: "Engineered a custom vanilla HTML5/CSS3/ES6 architecture with instant client-side course filtering, accessible registration forms with step-by-step progress, and an interactive notice board.",
    results: [
      { metric: "Load Time", before: "5.8s", after: "0.6s", change: "-89%" },
      { metric: "Lighthouse Score", before: "38/100", after: "99/100", change: "+160%" },
      { metric: "Mobile Usability", before: "Poor", after: "100% Pixel-Perfect", change: "Flawless" },
      { metric: "Admissions Form Submissions", before: "Baseline", after: "+65% Increase", change: "Substantial" }
    ]
  },

  experience: [
    {
      period: "2025 - Present",
      role: "Lead Frontend Developer & UI Specialist",
      company: "Freelance & Creative Digital Solutions (Worldwide)",
      description: "Delivering bespoke, high-performance web applications, landing pages, and interactive UI systems for global clients. Specialized in turning complex Figma prototypes into pristine, production-ready code with 95+ PageSpeed scores.",
      skills: ["HTML5", "CSS3 Grid/Flex", "JavaScript ES6+", "Web Performance", "UI/UX"]
    },
    {
      period: "2024 - 2025",
      role: "Junior Web Developer & Designer",
      company: "Tech Initiatives & Project Labs",
      description: "Developed responsive web interfaces, engineered interactive components (sliders, modal managers, forms), optimized Core Web Vitals, and maintained cross-browser compatibility across Chrome, Safari, and Firefox.",
      skills: ["JavaScript", "Responsive Design", "DOM Manipulation", "Git/GitHub", "CSS Animations"]
    },
    {
      period: "2024",
      role: "Web Development Specialist (Self-Driven Mastery)",
      company: "Continuous Learning & Open Source",
      description: "Completed intensive practical curriculum in modern web fundamentals, building 20+ hands-on projects, mastering Git workflows, and contributing to frontend experiments.",
      skills: ["HTML5", "CSS3", "JavaScript Fundamentals", "Algorithms", "Debugging"]
    }
  ],

  education: [
    {
      degree: "Intermediate in Science / Pre-Engineering",
      institution: "Higher Secondary Academic Institution",
      period: "2025 - 2027",
      status: "In Progress",
      description: "Focusing on analytical mathematics, physics, and computational thinking while actively engineering modern web software."
    },
    {
      degree: "Advanced Web & Frontend Engineering Mastery",
      institution: "Self-Directed Practical Curriculum & Bootcamps",
      period: "2024 - Present",
      status: "Certified & Practicing",
      description: "Mastered modern ECMAScript standards, responsive CSS architecture, accessibility guidelines (WCAG), and web performance optimization."
    }
  ],

  certifications: [
    {
      id: "cert-frontend-specialist",
      title: "Certified Frontend Web Developer",
      issuer: "Professional Web Development Institute",
      year: "2025",
      credentialId: "DM-FE-9842",
      imagePath: "assets/certificates/cert-frontend.svg",
      description: "Comprehensive verification of advanced HTML5, modern CSS3 layout systems, responsive UI patterns, and ES6+ programming.",
      badge: "Verified Expert",
      icon: "🏆"
    },
    {
      id: "cert-js-algorithms",
      title: "JavaScript ES6+ & DOM Architecture",
      issuer: "Advanced Coding Academy",
      year: "2025",
      credentialId: "DM-JS-7731",
      imagePath: "assets/certificates/cert-javascript.svg",
      description: "Validated expertise in asynchronous JavaScript, Fetch API, DOM manipulation, custom event systems, and performance tuning.",
      badge: "Honors",
      icon: "⚡"
    },
    {
      id: "cert-responsive-ui",
      title: "Responsive Web Design & Glassmorphism Specialist",
      issuer: "UI/UX Standards Council",
      year: "2024",
      credentialId: "DM-RWD-5519",
      imagePath: "assets/certificates/cert-responsive.svg",
      description: "Certification covering CSS Grid, Flexbox, media query strategies, mobile-first design, and modern dark-mode glassmorphic aesthetics.",
      badge: "Distinction",
      icon: "🎨"
    }
  ],

  achievements: [
    {
      icon: "🏆",
      title: "Top Frontend Developer Project",
      year: "2025",
      desc: "Recognized for building high-performance educational and agency web experiences with sub-second load times."
    },
    {
      icon: "⭐",
      title: "25+ Deployed Web Projects",
      year: "2025",
      desc: "Delivered responsive web applications with 100% positive client feedback and high accessibility ratings."
    },
    {
      icon: "💻",
      title: "10K+ Lines of Hand-Crafted Code",
      year: "2024 - 2026",
      desc: "Engineered clean, modular, semantic code with zero framework bloat and strict adherence to modern standards."
    },
    {
      icon: "📜",
      title: "Multiple Professional Certifications",
      year: "2024 - 2026",
      desc: "Earned distinguished credentials in Frontend Development, JavaScript Architecture, and Modern Responsive UI."
    }
  ],

  testimonials: [
    {
      quote: "Darshan is an exceptional frontend developer! He converted our complex Figma designs into a blazing fast, pixel-perfect website within days. His attention to micro-animations and mobile responsiveness blew our team away.",
      author: "Ahmed R.",
      role: "Founder & Creative Director",
      company: "Nexus Digital Agency",
      avatarText: "AR",
      rating: 5
    },
    {
      quote: "Working with Darshan (Dashu) was one of the smoothest experiences we've had. The educational portal he built for us loads in under a second and is incredibly easy for both teachers and parents to navigate. Highly recommended!",
      author: "Prof. S. Khan",
      role: "Academic Administrator",
      company: "Horizon Academy",
      avatarText: "SK",
      rating: 5
    },
    {
      quote: "If you need someone who truly understands modern CSS, glassmorphism, and lightning-fast JavaScript without relying on bloated libraries, Darshan is your developer. Top notch quality!",
      author: "Bilal Malik",
      role: "Product Manager",
      company: "TechVentures Inc.",
      avatarText: "BM",
      rating: 5
    },
    {
      quote: "Darshan delivered beyond our expectations. Communication was prompt, updates were daily, and the final website scored 99 on Google PageSpeed. Will definitely hire him for our upcoming projects.",
      author: "Tariq Mehmood",
      role: "E-Commerce Entrepreneur",
      company: "Aura Retail",
      avatarText: "TM",
      rating: 5
    }
  ],

  githubActivity: {
    username: "Darshanmalhi59",
    totalContributions: "840+ Contributions in the last year",
    repos: [
      { name: "My-Portfolio", url: "https://github.com/Darshanmalhi59/My-Portfolio", stars: 42, forks: 12, lang: "JavaScript", desc: "Ultra-premium dark UI portfolio with 3D tilt, canvas particles, and smooth animations." },
      { name: "educational-portal-suite", url: "https://github.com/Darshanmalhi59/My-Portfolio", stars: 38, forks: 9, lang: "HTML/CSS/JS", desc: "Full-scale academic portal with dynamic admissions, notice board & fee calculator." },
      { name: "glassmorphic-ui-engine", url: "https://github.com/Darshanmalhi59/My-Portfolio", stars: 67, forks: 19, lang: "CSS3", desc: "Pure CSS glassmorphic design token system with dark & light theme presets." },
      { name: "kanban-flow-vanilla", url: "https://github.com/Darshanmalhi59/My-Portfolio", stars: 29, forks: 8, lang: "JavaScript", desc: "Trello-like drag and drop task manager with zero dependencies and auto-save." }
    ],
    languages: [
      { name: "JavaScript", percent: 45, color: "#f7df1e" },
      { name: "CSS3 / SCSS", percent: 35, color: "#00f0ff" },
      { name: "HTML5", percent: 20, color: "#f97316" }
    ]
  },

  blog: [
    {
      id: "mastering-modern-css-glassmorphism",
      title: "Mastering Modern CSS: Glassmorphism, Gradients & 3D Tilt",
      date: "August 2026",
      readTime: "5 min read",
      category: "CSS & UI",
      excerpt: "Explore how to create deep, frosted glass aesthetic UI cards with subtle glowing borders and hardware-accelerated 3D hover effects.",
      content: `
### The Power of Modern CSS Glassmorphism
Glassmorphism has become one of the most defining design styles of the modern web era. When paired with soft gradients and dark backgrounds, it creates a tactile depth that feels both futuristic and polished.

#### 1. The Core CSS Recipe
To achieve true glassmorphism without compromising readability, you need the right balance of \`backdrop-filter\`, subtle background translucency, and a multi-stop border gradient:

\`\`\`css
.glass-card {
  background: rgba(17, 24, 51, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}
\`\`\`

#### 2. Enhancing with Glowing Borders
By using CSS \`radial-gradient\` positioned with JavaScript mouse tracking, you can create luminous borders that illuminate exactly where the user moves their cursor.

#### 3. Performance Considerations
Always use \`transform: translateZ(0)\` or \`will-change\` sparingly to ensure mobile GPUs render blurred backdrops smoothly at 60 frames per second.
      `
    },
    {
      id: "building-zero-dependency-web-apps",
      title: "Building Fast, Zero-Dependency JavaScript Web Apps",
      date: "July 2026",
      readTime: "6 min read",
      category: "JavaScript",
      excerpt: "Why building with pure HTML5, CSS3, and ES6+ JS provides unbeatable speed, zero security vulnerabilities, and 100/100 Lighthouse scores.",
      content: `
### Why Pure Vanilla JavaScript Still Rules
In an era where websites often ship 3MB of React or Angular bundles just to render static pages, mastering pure Vanilla JavaScript gives developers an unmatched competitive edge.

#### 1. Sub-Second Load Speeds
When you remove heavy framework runtimes, your website parses in milliseconds. The browser doesn't have to evaluate megabytes of virtual DOM algorithms—it directly renders native HTML.

#### 2. Native Modern Web APIs
Modern browsers have built-in superpowers:
- **IntersectionObserver** for buttery smooth scroll animations and lazy loading
- **ResizeObserver** for adaptive component responsiveness
- **HTML5 Drag and Drop API** for interactive boards
- **Custom Events & Web Storage** for instantaneous local state persistence

#### 3. Long-Term Maintainability
A Vanilla JS project written today will still run flawlessly in 10 years without worrying about breaking dependency upgrades or deprecated node modules.
      `
    },
    {
      id: "figma-to-pixel-perfect-code-guide",
      title: "From Figma to Pixel-Perfect Code: A Developer's Guide",
      date: "June 2026",
      readTime: "4 min read",
      category: "Workflow",
      excerpt: "A practical step-by-step workflow for translating Figma design tokens into clean, scalable CSS variables and semantic HTML layouts.",
      content: `
### Bridging Design and Code
Transforming a Figma canvas into a living website requires more than just copying CSS properties. It demands understanding design intent, fluid spacing, and modular component architecture.

#### 1. Extracting Design Tokens
Start by auditing the Figma file for:
- Core color palettes (Primary, Surface, Text, Accent Glows)
- Typography scales (Heading 1 down to tiny caption tags)
- Elevation and drop shadow variables

#### 2. Mobile-First Fluid Spacing
Use modern CSS \`clamp()\` functions for responsive typography and margins so the design scales smoothly from 320px mobile screens to 4K displays without breaking.

#### 3. Micro-Interactions that Delight
Add subtle hover states, magnetic buttons, and smooth modal transitions to turn a static design into an emotional user experience.
      `
    }
  ],

  faqs: [
    {
      question: "What technologies do you specialize in?",
      answer: "I specialize in modern Vanilla web technologies: semantic HTML5, advanced CSS3 (Grid, Flexbox, Keyframe Animations, Glassmorphism), and modern ES6+ JavaScript. I also work with Git, GitHub, Figma-to-code conversion, Web APIs, and Core Web Vitals optimization."
    },
    {
      question: "Do you build 100% responsive and mobile-friendly websites?",
      answer: "Yes, absolutely! Every website I develop is built mobile-first. I rigorously test across all screen sizes (320px smartphones, tablets, laptops, and ultra-wide desktops) to ensure flawless layout, touch-friendly navigation, and zero horizontal scroll."
    },
    {
      question: "Can you convert my Figma, Adobe XD, or Sketch design into clean code?",
      answer: "Yes! I specialize in pixel-perfect design-to-code conversions. I inspect all spacing, typography, colors, and interactive states to produce clean, semantic, and easily maintainable HTML/CSS/JS with 1:1 visual fidelity."
    },
    {
      question: "How do you guarantee fast website loading speeds?",
      answer: "I write clean, hand-crafted code without unnecessary third-party bloat. I implement modern performance techniques including image lazy-loading, WebP format usage, CSS hardware acceleration, script deferral, and optimized asset delivery to target 95+ Google Lighthouse scores."
    },
    {
      question: "Can you work on or improve an existing website?",
      answer: "Yes. Whether you need a visual redesign, dark-mode addition, bug fixes, responsiveness repair, or performance speed optimization, I can refactor and enhance your existing codebase smoothly."
    },
    {
      question: "How can we start a project and what is your turnaround time?",
      answer: "You can reach out directly via WhatsApp at 03363924510 or email me at darshanmalhi59@gmail.com. After a brief discussion of your goals and requirements, landing pages are typically delivered in 3–5 days and full websites in 7–14 days."
    }
  ]
};
