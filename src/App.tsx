import React, { useState, useEffect, useRef } from 'react';
import { 
  Sun, 
  Moon, 
  Monitor, 
  Code2, 
  Layers, 
  Briefcase, 
  GraduationCap, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  ExternalLink, 
  Menu, 
  X, 
  CheckCircle, 
  Send, 
  Github, 
  Linkedin, 
  Twitter, 
  ChevronRight, 
  Download, 
  Award, 
  Sparkles, 
  Clock, 
  Coffee,
  Check,
  Eye,
  Terminal,
  Activity,
  ShoppingBag,
  TrendingUp
} from 'lucide-react';

// Custom Type Definitions
interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'web' | 'ui-ux' | 'saas';
  desc: string;
  longDesc: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
}

interface TimelineItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  type: 'experience' | 'education';
}

export default function App() {
  // Navigation active tab
  const [activeSection, setActiveSection] = useState('home');
  // Mobile menu open state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Theme state: 'dark' | 'light'
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  // Selected project for modal details
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Interactive Project states (used in the live preview mockups)
  const [activeFintechPeriod, setActiveFintechPeriod] = useState<'1W' | '1M' | '1Y'>('1M');
  const [ecommerceCartCount, setEcommerceCartCount] = useState(0);
  const [ecommerceColor, setEcommerceColor] = useState<'black' | 'blue' | 'white'>('blue');
  const [analyticsStatus, setAnalyticsStatus] = useState<'healthy' | 'warning' | 'error'>('healthy');
  const [analyticsPing, setAnalyticsPing] = useState(24);
  const [aiArtPrompt, setAiArtPrompt] = useState('Abstract crystal shards, deep blue neon glow, floating in void');
  const [isGeneratingArt, setIsGeneratingArt] = useState(false);
  const [generatedArtSeed, setGeneratedArtSeed] = useState(1);

  // Contact Form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Projects list
  const projects: Project[] = [
    {
      id: 'fintech-dashboard',
      title: 'Apex Wealth Terminal',
      subtitle: 'Premium Wealth Management Suite',
      category: 'web',
      desc: 'High-performance glassmorphic fintech dashboard designed for dynamic portfolio analysis, real-time asset tracking, and smart rebalancing.',
      longDesc: 'Apex Wealth Terminal is a state-of-the-art wealth management platform. It combines rich vector data visualization, lightweight canvas charts, and instant transaction feeds. Developed for family offices and active investors who require high-density telemetry alongside beautiful visual balance. Built using advanced React layout systems, optimizing render speeds even under rapid data updates.',
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Recharts', 'Framer Motion'],
      metrics: [
        { label: 'Asset Latency', value: '< 12ms' },
        { label: 'Transaction Speed', value: 'Instant' },
        { label: 'Client Retention', value: '99.4%' }
      ],
      accentColor: '#3b82f6'
    },
    {
      id: 'saas-analytics',
      title: 'PulseTelemetry',
      subtitle: 'Real-time Server Analytics',
      category: 'saas',
      desc: 'Real-time infrastructure performance monitor displaying active metrics, network load patterns, and memory usage details in a sleek dashboard.',
      longDesc: 'PulseTelemetry is an infrastructure monitoring tool tailored for DevOps teams looking to escape heavy, outdated administrative layouts. By using custom-designed SVG graphs and lightweight state management, PulseTelemetry visualizes server cluster status in a beautifully clean, highly informative dashboard. It supports multiple node clusters, alert system overrides, and rapid performance reporting.',
      technologies: ['React 19', 'Tailwind CSS v4', 'WebSockets', 'D3.js', 'TypeScript'],
      metrics: [
        { label: 'Bundle Size', value: '32KB Gzipped' },
        { label: 'Max Concurrency', value: '10k+ nodes' },
        { label: 'Setup Time', value: '3 Minutes' }
      ],
      accentColor: '#00d2ff'
    },
    {
      id: 'ecommerce',
      title: 'Veloce Atelier',
      subtitle: 'High-End Headless E-Commerce',
      category: 'web',
      desc: 'Ultra-fast luxury e-commerce platform with elegant hover micro-interactions, responsive filters, and frictionless custom checkout flows.',
      longDesc: 'Veloce Atelier is a luxury boutique concept built on a headless commerce architecture. It prioritizes stunning visual feedback, utilizing responsive grid structures, beautiful aspect ratio frames, and elegant micro-animations. From fluidly updating cart tallies to responsive product image cards, the entire experience is designed to feel highly exclusive, lightweight, and ultra-premium.',
      technologies: ['Next.js', 'React 19', 'Tailwind CSS v4', 'Stripe API', 'GraphQL'],
      metrics: [
        { label: 'Lighthouse Score', value: '100/100' },
        { label: 'Conversion Lift', value: '+24.6%' },
        { label: 'Load Time', value: '0.4s' }
      ],
      accentColor: '#6366f1'
    },
    {
      id: 'ai-art-generator',
      title: 'Synthetix AI',
      subtitle: 'Creative Generative Canvas',
      category: 'ui-ux',
      desc: 'A futuristic design system for a generative AI platform, featuring dark immersive views, glowing neon panels, and premium inputs.',
      longDesc: 'Synthetix AI represents an immersive design system constructed for next-generation generative creative suites. This project details a futuristic control cabin with highly specialized glass panels, neon sliders, dynamic prompt optimization, and fluid model configuration trees. It is styled with specialized dark tones, vivid blue and purple highlights, and micro-hover glows.',
      technologies: ['React 19', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'Tailwind v4'],
      metrics: [
        { label: 'Generation Time', value: '1.8s' },
        { label: 'Creative Accuracy', value: '98.2%' },
        { label: 'Active Creators', value: '140k+' }
      ],
      accentColor: '#8b5cf6'
    }
  ];

  // Timeline (Experience and Education)
  const timeline: TimelineItem[] = [
    {
      year: '2024 - Present',
      role: 'Senior Frontend Engineer & Designer',
      company: 'Zenith Labs Corp',
      desc: 'Leading the development of highly responsive consumer facing products. Refactored state synchronization pipelines, reduced overall render delays by 35%, and established a glassmorphic standard design system.',
      type: 'experience'
    },
    {
      year: '2021 - 2024',
      role: 'Lead UI/UX Developer',
      company: 'Vortex Tech Partners',
      desc: 'Designed and deployed premium interactive web applications. Specialized in creating beautiful client interfaces, fluid dashboard telemetry systems, and custom modular web components.',
      type: 'experience'
    },
    {
      year: '2019 - 2021',
      role: 'Full-Stack Developer',
      company: 'ByteCraft Interactive',
      desc: 'Built custom responsive web portals, integrated third-party payment gates, and optimized heavy database queries. Promoted clean components and automated modular state libraries.',
      type: 'experience'
    },
    {
      year: '2016 - 2019',
      role: 'Bachelor of Computer Science',
      company: 'University of Engineering',
      desc: 'Graduated with Honors. Specialized in Software Architecture, Human-Computer Interaction (HCI), Graphic Design Principles, and Agile methodologies.',
      type: 'education'
    }
  ];

  // Projects filter category
  const [projectFilter, setProjectFilter] = useState<'all' | 'web' | 'ui-ux' | 'saas'>('all');
  const filteredProjects = projectFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === projectFilter);

  // Hook to automatically initialize theme based on system preference or saved value
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme ? (savedTheme as 'dark' | 'light') : (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    // Listener for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
      }
    };
    
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  // Theme toggle handler
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  // Smooth scroll helper with dynamic active navigation tracking
  const navigateToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Scroll spy to highlight current active navigation element
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live telemetry generator for PulseTelemetry mockup
  useEffect(() => {
    const timer = setInterval(() => {
      setAnalyticsPing(prev => {
        const delta = Math.floor(Math.random() * 7) - 3; // -3 to +3
        const newVal = prev + delta;
        return Math.max(14, Math.min(42, newVal));
      });
    }, 1200);

    return () => clearInterval(timer);
  }, []);

  // Contact form submission simulator
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000); // clear banner after 5s
    }, 1500);
  };

  // Generate abstract background gradients representing custom AI generated art
  const generateAiArtBackground = () => {
    if (isGeneratingArt) {
      return 'animate-pulse bg-gradient-to-tr from-blue-900/40 via-purple-900/40 to-slate-900/40';
    }
    switch (generatedArtSeed) {
      case 1:
        return 'bg-gradient-to-tr from-blue-950/80 via-[#0a1128] to-indigo-950/80 border border-blue-500/20';
      case 2:
        return 'bg-gradient-to-br from-[#0c0f1d] via-[#1a0f30] to-[#0c0f1d] border border-purple-500/20';
      case 3:
        return 'bg-gradient-to-r from-cyan-950/80 via-[#031525] to-emerald-950/80 border border-emerald-500/20';
      default:
        return 'bg-slate-950';
    }
  };

  const triggerArtGeneration = () => {
    setIsGeneratingArt(true);
    setTimeout(() => {
      setIsGeneratingArt(false);
      setGeneratedArtSeed(prev => (prev % 3) + 1);
    }, 2000);
  };

  return (
    <div className={`min-h-screen font-sans overflow-x-hidden transition-colors duration-500 ${
      theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#f4f7fa] text-slate-900'
    }`}>
      
      {/* BACKGROUND DECORATIONS & AMBIENT GLOWS */}
      <div className="absolute top-[-100px] right-[-100px] w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-600/10 dark:bg-blue-600/8 rounded-full blur-[80px] md:blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute top-[800px] left-[-150px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-900/5 dark:bg-blue-900/4 rounded-full blur-[70px] md:blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[200px] right-[-100px] w-[400px] md:w-[700px] h-[400px] md:h-[700px] bg-blue-600/5 dark:bg-blue-600/3 rounded-full blur-[90px] md:blur-[160px] pointer-events-none z-0"></div>

      {/* FIXED TOP NAVIGATION BAR */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/2 backdrop-blur-md border-b border-black/5 dark:border-white/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex justify-between items-center">
          
          {/* Logo */}
          <div 
            onClick={() => navigateToSection('home')} 
            className="flex items-center gap-3 group cursor-pointer"
            id="nav-logo"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
              <span className="font-extrabold text-xl text-white">J</span>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 dark:from-white dark:via-slate-200 dark:to-blue-400 bg-clip-text text-transparent">
              AZAM<span className="text-blue-500">.DEV</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-8 items-center text-sm font-semibold">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigateToSection(item)}
                className={`relative py-2 capitalize transition-colors duration-300 ${
                  activeSection === item 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                id={`nav-link-${item}`}
              >
                {item}
                {activeSection === item && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 rounded-full animate-fade-in"></span>
                )}
              </button>
            ))}
            
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-neutral-800 mx-2"></div>
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 flex items-center justify-center cursor-pointer"
              title="Toggle theme"
              id="theme-toggle"
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            <button 
              onClick={() => navigateToSection('contact')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 hover:scale-102 hover:shadow-lg hover:shadow-blue-600/20 active:scale-98 text-white rounded-xl text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer"
              id="nav-action-btn"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Right Controls (Hamburger & Theme) */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
              id="mobile-theme-toggle"
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE NAV DRAWER */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} id="mobile-menu-drawer">
        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
        
        {/* Drawer Panel */}
        <div className={`absolute top-20 right-4 left-4 p-6 rounded-2xl bg-white/95 dark:bg-[#0c0c0f]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 flex flex-col gap-5 shadow-2xl transition-all duration-300 ${
          mobileMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
        }`}>
          <div className="flex flex-col gap-3">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigateToSection(item)}
                className={`w-full py-3 px-4 text-left rounded-xl capitalize font-semibold transition-colors ${
                  activeSection === item 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
                id={`mobile-nav-link-${item}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="h-[1px] bg-slate-200 dark:bg-white/10"></div>
          
          <button 
            onClick={() => navigateToSection('contact')}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold tracking-wide shadow-lg shadow-blue-600/15"
            id="mobile-nav-action"
          >
            Let's Talk
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-20 relative z-10 flex flex-col gap-32">
        
        {/* SECTION 1: HERO CONTAINER */}
        <section id="home" className="min-h-[80vh] flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center pt-2 pb-12 md:pt-4 md:pb-16">
          
          {/* Left Text details */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8 items-start animate-fade-in-up">
            
            {/* Core catchy heading in a gorgeous floating Glass Capsule Card with a Code Screen Background */}
            <div className="w-full relative overflow-hidden rounded-[32px] py-14 px-8 sm:py-20 sm:px-10 md:py-24 md:px-12 lg:py-26 border border-slate-200/30 dark:border-white/10 shadow-[0_20px_50px_rgba(59,130,246,0.15)] dark:shadow-[0_20px_50px_rgba(59,130,246,0.08)] group transition-all duration-500 hover:scale-[1.01] hover:border-blue-500/30 dark:hover:border-blue-400/20">
              {/* Background image representing code/VS Code on a developer laptop screen */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ 
                  backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80')",
                }}
              />
              
              {/* Dense glassmorphic blur and premium dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-slate-50/85 to-blue-50/80 dark:from-slate-950/90 dark:via-neutral-900/85 dark:to-blue-950/90 backdrop-blur-[12px]" />
              
              {/* Subtle tech grid patterns */}
              <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.07] pointer-events-none" />
              
              {/* Dynamic decorative light spot */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/10 dark:bg-blue-400/20 rounded-full blur-[60px] pointer-events-none group-hover:scale-125 transition-transform duration-1000" />
              
              {/* Layout Content */}
              <div className="relative z-10 flex flex-col justify-center">
                
                {/* Dynamic Headline Text inside the Glass Capsule */}
                <h1 className="font-display leading-[1.3] tracking-tight">
                  <span className="font-light text-slate-500 dark:text-white/60 block text-lg sm:text-xl md:text-2xl mb-1">
                    Membangun
                  </span>
                  <span className="inline-block font-black text-2xl sm:text-3xl md:text-4xl my-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent filter drop-shadow-sm">
                    Pengalaman Digital
                  </span>
                  <span className="font-extrabold text-xl sm:text-2xl md:text-3xl block mt-1 text-slate-800 dark:text-slate-100">
                    Dengan Presisi.
                  </span>
                </h1>
                
              </div>
            </div>
 
            {/* Friendly introduction paragraph */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Halo, saya <span className="font-bold text-slate-900 dark:text-white">azam</span>. Seorang fullatack developer yang berspesialisasi dalam membangun antarmuka dan sistem modern berkinerja tinggi, interaksi halus, dan arsitektur kode yang bersih dan sistem yang bersih dan aman.
            </p>
 
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-2 w-full sm:w-auto">
              <button 
                onClick={() => navigateToSection('projects')}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold tracking-wide hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
                id="hero-primary-btn"
              >
                Lihat Portofolio
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => navigateToSection('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-slate-200 dark:border-white/10 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10 hover:border-blue-500/40 rounded-2xl font-bold tracking-wide hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
                id="hero-secondary-btn"
              >
                Hubungi Saya
              </button>
            </div>
 
          </div>
 
          {/* Right Metrics Bento Card Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full h-fit py-0 animate-fade-in-up-delay">
            
            {/* Large Bento Card */}
            <div className="col-span-2 bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-3xl p-6 md:p-8 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between group shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-neutral-900 flex items-center justify-center border border-slate-200/50 dark:border-white/5 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform duration-300">
                  <Code2 size={24} />
                </div>
                <span className="text-xs text-slate-400 dark:text-neutral-500 font-mono tracking-wider">01 / FULLSTACK DEV</span>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Pengembang Ahli</h3>
                <p className="text-sm text-slate-500 dark:text-neutral-400 mt-2 leading-relaxed">
                  Menguasai berbagai bahasa pemerograman seperti JavaScript, TypeScript, Python, Golang, dart, kotlin hingga php. selain itu juga menguasai berbagai framework sepeti react, nextjs, laravel dll. aktif di bidang pengembangan web dan tools scan kerentanan pada suatu website hingga aplikasi mobile.
                </p>
              </div>
            </div>

            {/* Metric Card 1 */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-3xl p-6 hover:border-blue-500/30 transition-all duration-300 shadow-sm flex flex-col justify-between group">
              <span className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform duration-300 origin-left">30+</span>
              <div>
                <h4 className="text-xs text-slate-400 dark:text-neutral-500 uppercase font-mono tracking-widest mt-2">Proyek Selesai</h4>
                <p className="text-[10px] text-slate-400 dark:text-neutral-500 mt-1">Skala menengah hingga besar</p>
              </div>
            </div>

            {/* Metric Card 2 */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-3xl p-6 hover:border-blue-500/30 transition-all duration-300 shadow-sm flex flex-col justify-between group">
              <span className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform duration-300 origin-left">1+</span>
              <div>
                <h4 className="text-xs text-slate-400 dark:text-neutral-500 uppercase font-mono tracking-widest mt-2">Tahun Pengalaman</h4>
                <p className="text-[10px] text-slate-400 dark:text-neutral-500 mt-1">Di fullstack dan cyber securty</p>
              </div>
            </div>

          </div>

        </section>

        {/* SECTION 2: ABOUT / TIMELINE */}
        <section id="about" className="py-12 border-t border-slate-200/50 dark:border-white/5">
          
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Sticky Left Column with Profile Intro */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit flex flex-col gap-5 items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                <Sparkles size={14} className="text-blue-500" />
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Tentang Saya</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Kisah Karir & Pendidikan</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                Fokus utama saya adalah menjembatani jarak antara estetika visual visual yang memukau dan keandalan kode rekayasa perangkat lunak. Saya merancang interaksi yang bermakna bagi pengguna sekaligus menjaga kebersihan basis kode.
              </p>
              
              {/* Download Resume / Mini details card */}
              <div className="w-full mt-2 bg-white/30 dark:bg-white/2 backdrop-blur-md border border-slate-200/50 dark:border-white/5 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">CV / Portfolio PDF</h4>
                    <p className="text-[10px] text-slate-400 dark:text-neutral-500">Terbaru diupdate Juni 2026</p>
                  </div>
                </div>
                <button 
                  onClick={() => alert('Mengunduh resume... (Simulator)')}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  title="Unduh CV"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>

            {/* Right Column with Work & Study Timeline */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Segmented header titles */}
              <div className="flex gap-4 border-b border-slate-200/50 dark:border-white/5 pb-4 mb-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Briefcase size={18} className="text-blue-500" />
                  Pengalaman Kerja & Studi
                </h3>
              </div>

              {/* Vertical Timeline Tree */}
              <div className="relative pl-6 border-l border-slate-200 dark:border-neutral-800 flex flex-col gap-8">
                
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative group" id={`timeline-item-${idx}`}>
                    
                    {/* Pulsing timeline node */}
                    <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#050505] group-hover:border-blue-500 group-hover:scale-110 transition-all duration-300 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-neutral-800 group-hover:bg-blue-500 transition-colors"></span>
                    </span>

                    {/* Timeline card styled with glass */}
                    <div className="bg-white/40 dark:bg-white/3 backdrop-blur-md border border-slate-200/50 dark:border-white/5 rounded-2xl p-5 md:p-6 hover:border-blue-500/20 dark:hover:border-blue-500/25 transition-all duration-300 shadow-sm flex flex-col gap-3">
                      
                      {/* Title & Organization header */}
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                        <div>
                          <h4 className="text-base md:text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {item.role}
                          </h4>
                          <p className="text-xs md:text-sm text-slate-500 dark:text-neutral-400 font-medium">
                            {item.company}
                          </p>
                        </div>
                        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200/40 dark:border-white/5 text-slate-600 dark:text-slate-300 text-[10px] md:text-xs font-mono font-bold w-fit">
                          {item.year}
                        </span>
                      </div>

                      {/* Detail text */}
                      <p className="text-xs md:text-sm text-slate-500 dark:text-neutral-400 leading-relaxed">
                        {item.desc}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>

        {/* SECTION 3: SKILLS BENTO GRID */}
        <section id="skills" className="py-12 border-t border-slate-200/50 dark:border-white/5">
          
          <div className="flex flex-col items-center gap-4 text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
              <Code2 size={14} className="text-blue-500" />
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Keahlian</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Eksplorasi Tech Stack Utama</h2>
            <p className="text-sm md:text-base text-slate-500 dark:text-neutral-400 max-w-xl leading-relaxed">
              Daftar teknologi dan alat desain yang saya gunakan secara profesional untuk merealisasikan ide menjadi produk nyata berkecepatan tinggi.
            </p>
          </div>

          {/* Bento-style categorization of skills */}
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6">
            
            {/* Card 1: Frontend Development */}
            <div className="lg:col-span-8 bg-white/40 dark:bg-white/3 backdrop-blur-xl border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-8 hover:border-blue-500/25 transition-all duration-300 shadow-sm flex flex-col gap-6">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Code2 size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Frontend Engineering</h3>
                  <p className="text-xs text-slate-400 dark:text-neutral-500">Membangun UI interaktif berkecepatan tinggi</p>
                </div>
              </div>

              {/* Progress-style skill bars */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'React 19 & Next.js', percent: 95 },
                  { name: 'TypeScript', percent: 90 },
                  { name: 'Tailwind CSS v4 & PostCSS', percent: 95 },
                  { name: 'State Management (Zustand, Redux)', percent: 85 },
                  { name: 'Single Page Applications (Vite)', percent: 92 },
                  { name: 'API Integrations & REST/GraphQL', percent: 88 }
                ].map((skill, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{skill.percent}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out shadow-sm shadow-blue-500/30"
                        style={{ width: `${skill.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Card 2: UI/UX & Creative Tools */}
            <div className="lg:col-span-4 bg-white/40 dark:bg-white/3 backdrop-blur-xl border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-8 hover:border-blue-500/25 transition-all duration-300 shadow-sm flex flex-col justify-between gap-6">
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Design & Craft</h3>
                    <p className="text-xs text-slate-400 dark:text-neutral-500">Menciptakan visual & maket navigasi</p>
                  </div>
                </div>

                {/* Grid tags for creative tools with hover details */}
                <div className="flex flex-wrap gap-2.5 mt-2">
                  {[
                    'Figma', 'UI Glassmorphism', 'Atomic Design', 
                    'Vector Assets', 'Design Systems', 'Wireframing', 
                    'Micro-interactions', 'Responsive Grids', 'Rhythm & Space'
                  ].map((tool, index) => (
                    <span 
                      key={index}
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-white/5 border border-slate-200/40 dark:border-white/5 hover:border-blue-500/40 dark:hover:border-blue-500/30 text-slate-600 dark:text-slate-300 rounded-xl transition-all duration-300 cursor-default hover:scale-102 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini feedback footer */}
              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 text-xs text-blue-600 dark:text-blue-400 leading-relaxed flex gap-2">
                <Sparkles size={16} className="shrink-0 mt-0.5" />
                <span>Konsisten menerapkan prinsip tipografi presisi, porsi negatif, dan kenyamanan kontras mata.</span>
              </div>

            </div>

            {/* Card 3: Backend & DevOps tools (Horizontal Bento) */}
            <div className="lg:col-span-12 bg-white/40 dark:bg-white/3 backdrop-blur-xl border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-8 hover:border-blue-500/25 transition-all duration-300 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Monitor size={22} />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">Sisi Server & Integrasi Pendukung</h3>
                  <p className="text-xs text-slate-400 dark:text-neutral-500 max-w-xl">
                    Melengkapi fungsionalitas visual dengan keandalan server modern untuk performa transfer data maksimal.
                  </p>
                </div>
              </div>

              {/* Technologies logos equivalents represented cleanly */}
              <div className="flex flex-wrap gap-2 md:gap-3 w-full md:w-auto">
                {['Node.js', 'Express', 'PostgreSQL', 'Firebase Auth', 'Git & CI/CD', 'Vercel / Docker'].map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="px-4 py-2.5 bg-slate-100 dark:bg-white/5 border border-slate-200/30 dark:border-white/5 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-mono font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </section>

        {/* SECTION 4: PROJECTS PORTFOLIO */}
        <section id="projects" className="py-12 border-t border-slate-200/50 dark:border-white/5">
          
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
            
            <div className="flex flex-col gap-4 items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                <Layers size={14} className="text-blue-500" />
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Portofolio</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Hasil Karya Unggulan</h2>
              <p className="text-sm text-slate-500 dark:text-neutral-400 max-w-xl">
                Daftar proyek terpilih yang menunjukkan integrasi sempurna antara rekayasa performa tinggi dan tampilan visual premium.
              </p>
            </div>

            {/* Category selection tabs */}
            <div className="flex gap-2 p-1 bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 rounded-2xl w-fit shrink-0 self-start md:self-auto">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'web', label: 'Web' },
                { id: 'saas', label: 'SaaS' },
                { id: 'ui-ux', label: 'UI/UX' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setProjectFilter(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all duration-300 cursor-pointer ${
                    projectFilter === tab.id 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15' 
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  id={`project-filter-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

          </div>

          {/* Grid of Projects */}
          <div className="grid md:grid-cols-2 gap-8" id="projects-grid">
            
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white/40 dark:bg-white/3 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-3xl p-6 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col justify-between cursor-pointer relative overflow-hidden"
                id={`project-card-${project.id}`}
                style={{ '--project-accent': project.accentColor } as React.CSSProperties}
              >
                
                {/* Accent corner light */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 blur-[50px] opacity-10 group-hover:opacity-30 transition-opacity pointer-events-none"
                  style={{ backgroundColor: project.accentColor }}
                ></div>

                {/* Header card info */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {project.category === 'web' ? 'Web Application' : project.category === 'saas' ? 'SaaS System' : 'Creative Design'}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mt-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-neutral-500 mt-0.5">{project.subtitle}</p>
                  </div>
                  
                  {/* Circle hover interactive indicator */}
                  <div className="w-10 h-10 rounded-full border border-slate-200/60 dark:border-white/10 group-hover:border-blue-500 group-hover:bg-blue-500/10 text-slate-400 dark:text-neutral-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center transition-all duration-300 shrink-0">
                    <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Visual Glass Representation of active mockup */}
                <div className="w-full h-44 bg-slate-100/80 dark:bg-slate-950/40 rounded-2xl border border-slate-200/40 dark:border-white/5 mb-6 overflow-hidden flex items-center justify-center relative p-4 group-hover:border-blue-500/20 transition-all duration-300">
                  
                  {/* Subtle decorative grid lines */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

                  {/* Render dynamic icon backgrounds representing each project type */}
                  {project.id === 'fintech-dashboard' && (
                    <div className="w-full h-full flex flex-col justify-between">
                      <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
                        <span className="flex items-center gap-1 font-bold"><TrendingUp size={12} className="text-blue-500" /> APEX PORTFOLIO</span>
                        <span className="text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">+14.2%</span>
                      </div>
                      
                      {/* Live stock-like tick chart with animating SVG path */}
                      <div className="relative flex-1 h-20 my-2 flex items-end">
                        <svg className="w-full h-full text-blue-500 dark:text-blue-400 drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]" viewBox="0 0 100 40" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="fintechCardGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d="M0,35 Q10,20 20,25 T40,15 T60,25 T80,8 T100,2" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse" />
                          <path d="M0,35 Q10,20 20,25 T40,15 T60,25 T80,8 T100,2 L100,40 L0,40 Z" fill="url(#fintechCardGrad)" opacity="0.1" />
                          <line x1="80" y1="0" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" opacity="0.5" />
                          <circle cx="80" cy="8" r="3" fill="#3b82f6" className="animate-ping" />
                          <circle cx="80" cy="8" r="2" fill="#3b82f6" />
                        </svg>
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-slate-900/95 text-white text-[8px] font-mono px-2 py-0.5 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
                          $142,482 <span className="text-emerald-400 font-bold">+$2.1K</span>
                        </div>
                      </div>

                      <div className="flex justify-between text-[8px] font-mono text-neutral-400 dark:text-neutral-500">
                        <span>LIVE TELEMETRY FEED</span>
                        <span className="text-blue-500 dark:text-blue-400 animate-pulse">● FEED ONLINE</span>
                      </div>
                    </div>
                  )}

                  {project.id === 'saas-analytics' && (
                    <div className="w-full h-full flex flex-col justify-between p-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 flex items-center gap-1 font-bold">
                          <Activity size={12} className="text-cyan-400 animate-pulse" /> CLUSTER-A-EAST
                        </span>
                        <span className="text-[9px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span> LIVE
                        </span>
                      </div>
                      
                      {/* Interactive server telemetry display */}
                      <div className="my-2 flex items-center justify-between gap-4">
                        <div className="flex flex-col">
                          <span className="text-2xl font-mono font-bold tracking-tight text-slate-800 dark:text-cyan-400">{analyticsPing}ms</span>
                          <span className="text-[8px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-mono">Response Time</span>
                        </div>
                        <div className="grid grid-cols-4 gap-1 bg-slate-200/50 dark:bg-neutral-900/60 p-2 rounded-xl border border-slate-300/30 dark:border-white/5">
                          {[...Array(8)].map((_, i) => (
                            <div 
                              key={i} 
                              className={`w-2.5 h-2.5 rounded-sm transition-all duration-300 ${
                                i === 3 && analyticsPing > 30 ? 'bg-amber-500' :
                                i === 6 ? 'bg-rose-500 animate-pulse' :
                                'bg-emerald-500 hover:bg-emerald-400'
                              }`}
                              style={{ animationDelay: `${i * 150}ms` }}
                            ></div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2 justify-between items-center text-[8px] font-mono text-neutral-400 dark:text-neutral-500 border-t border-slate-200/40 dark:border-white/5 pt-1">
                        <span>CPU: 12.4%</span>
                        <span className="text-cyan-400 animate-pulse font-bold">MEM: 4.1GB/16GB</span>
                        <span>SYS_UP: 99.9%</span>
                      </div>
                    </div>
                  )}

                  {project.id === 'ecommerce' && (
                    <div className="w-full h-full flex items-center justify-between gap-4">
                      {/* Luxury rotating container */}
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 relative overflow-hidden group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <ShoppingBag size={36} className="group-hover:scale-110 transition-transform duration-500 text-indigo-500 dark:text-indigo-400 drop-shadow-[0_4px_12px_rgba(99,102,241,0.4)]" />
                      </div>
                      
                      <div className="flex-1 flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-neutral-300">VELOCE ATELIER</span>
                          <span className="text-[9px] font-mono text-indigo-500 dark:text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded">$295.00</span>
                        </div>
                        <div className="h-1.5 bg-slate-200 dark:bg-neutral-800 rounded-full w-full overflow-hidden">
                          <div className="h-full bg-indigo-500 w-3/4 rounded-full group-hover:w-full transition-all duration-1000"></div>
                        </div>
                        <p className="text-[8px] text-slate-400 dark:text-neutral-500 font-mono">Frictionless Checkout Core</p>
                        <div className="flex gap-1.5 mt-0.5">
                          <span className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-white dark:ring-neutral-900 ring-offset-1 ring-offset-blue-500 shadow-sm"></span>
                          <span className="w-3 h-3 rounded-full bg-neutral-900 border border-white/20"></span>
                          <span className="w-3 h-3 rounded-full bg-amber-100"></span>
                          <span className="text-[8px] font-mono text-slate-400 dark:text-neutral-500 ml-1 mt-0.5">+4 Options</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {project.id === 'ai-art-generator' && (
                    <div className="w-full h-full rounded-xl flex items-center justify-center text-center relative overflow-hidden bg-gradient-to-r from-purple-950/60 via-indigo-950/40 to-purple-950/60 border border-purple-500/20 group-hover:border-purple-500/40 transition-colors duration-500 shadow-inner">
                      <div className="absolute top-2 right-2 flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
                      </div>
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:16px_16px] group-hover:scale-110 transition-transform duration-700"></div>
                      <div className="flex flex-col gap-1 items-center z-10 p-2">
                        <Sparkles size={30} className="text-purple-400 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_4px_12px_rgba(139,92,246,0.5)]" />
                        <span className="text-[10px] font-mono text-neutral-300 mt-1 bg-purple-950/80 border border-purple-500/30 px-2 py-0.5 rounded-md backdrop-blur-sm">
                          Prompt: "crystal neon void"
                        </span>
                        <span className="text-[8px] text-purple-400/80 font-mono animate-pulse mt-0.5">READY TO GENERATE</span>
                      </div>
                    </div>
                  )}

                </div>

                {/* Bottom card technologies details */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2.5 py-1 text-[10px] font-mono font-bold bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-lg border border-slate-200/30 dark:border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-[10px] font-mono font-bold bg-blue-500/10 text-blue-500 dark:text-blue-400 rounded-lg border border-blue-500/10">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  {/* High-impact floating key metric badge directly on card */}
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[8px] font-mono text-slate-400 dark:text-neutral-500 uppercase tracking-wider">{project.metrics[0].label}</span>
                    <span className="text-xs font-mono font-extrabold text-slate-800 dark:text-white mt-0.5 bg-slate-100 dark:bg-white/5 border border-slate-200/40 dark:border-white/5 px-2 py-0.5 rounded-md">
                      {project.metrics[0].value}
                    </span>
                  </div>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* SECTION 5: CONTACT */}
        <section id="contact" className="py-12 border-t border-slate-200/50 dark:border-white/5">
          
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Left Contact Info Column */}
            <div className="lg:col-span-5 flex flex-col gap-6 items-start">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                <Mail size={14} className="text-blue-500" />
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Kontak</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Ayo Mulai Kolaborasi!</h2>
              <p className="text-sm md:text-base text-slate-500 dark:text-neutral-400 max-w-md leading-relaxed">
                Ada ide proyek yang menarik, penawaran kerja, atau sekadar ingin berdiskusi santai? Hubungi saya kapan saja dan saya akan merespon sesegera mungkin.
              </p>

              {/* Direct links to channels */}
              <div className="flex flex-col gap-4 w-full mt-2">
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/30 dark:bg-white/2 border border-slate-200/40 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 shadow-sm group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-neutral-500 uppercase tracking-wider">Email Utama</h4>
                    <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">azx.gov@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/30 dark:bg-white/2 border border-slate-200/40 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 shadow-sm group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-neutral-500 uppercase tracking-wider">No. Telepon</h4>
                    <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">tidak tersedia</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/30 dark:bg-white/2 border border-slate-200/40 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 shadow-sm group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-neutral-500 uppercase tracking-wider">Lokasi</h4>
                    <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">bandar lampung, Indonesia</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              
              <div className="bg-white/40 dark:bg-white/3 backdrop-blur-xl border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-md">
                
                {formSubmitted ? (
                  <div className="py-12 flex flex-col items-center text-center gap-4 animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mb-2">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Pesan Terkirim Sukses!</h3>
                    <p className="text-sm text-slate-500 dark:text-neutral-400 max-w-sm leading-relaxed">
                      Terima kasih sudah menghubungi saya. Saya telah menerima pesan Anda dan akan segera menghubungi kembali dalam waktu 24 jam.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                    
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Nama Lengkap *</label>
                        <input 
                          type="text" 
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Masukkan nama Anda"
                          className="px-4 py-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl text-sm outline-none text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 transition-all duration-300"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Alamat Email *</label>
                        <input 
                          type="email" 
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="nama@email.com"
                          className="px-4 py-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl text-sm outline-none text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Subjek</label>
                      <input 
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="Kerja sama, proyek baru, atau penawaran kerja"
                        className="px-4 py-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl text-sm outline-none text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 transition-all duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Isi Pesan *</label>
                      <textarea 
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Tuliskan detail pesan Anda di sini..."
                        className="px-4 py-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl text-sm outline-none text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 transition-all duration-300 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formLoading}
                      className="px-6 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-700 text-white rounded-2xl font-bold tracking-wide shadow-lg hover:shadow-xl shadow-blue-600/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      {formLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Mengirim...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </button>

                  </form>
                )}

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/50 dark:border-white/5 bg-white/40 dark:bg-white/2 backdrop-blur-md relative z-10 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:justify-between md:items-center gap-8">
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="font-extrabold text-sm text-white">J</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">AZAM.DEV</span>
            </div>
            <p className="text-xs text-slate-400 dark:text-neutral-500 max-w-sm leading-relaxed">
              Didesain dan dikembangkan sendiri dengan presisi visual modern dan performa optimal.
            </p>
          </div>

          <div className="flex items-center gap-6">
            
            {/* Social channels */}
            <div className="flex gap-3">
              <a 
                href="https://github.com/zax-universe" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 hover:bg-blue-500/5"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 hover:bg-blue-500/5"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 hover:bg-blue-500/5"
              >
                <Twitter size={18} />
              </a>
            </div>

            <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
              &copy; 2026 azx.web.id
            </span>

          </div>

        </div>
      </footer>

      {/* DYNAMIC DETAILS GLASS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6" id="project-details-modal">
          
          {/* Backdrop blurring the behind layout */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setSelectedProject(null)}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-white dark:bg-[#0c0c0f] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-4xl h-[90vh] md:h-auto md:max-h-[85vh] overflow-y-auto shadow-2xl animate-scale-up-fade flex flex-col md:grid md:grid-cols-12 gap-6 p-6 md:p-8 z-10">
            
            {/* Close Floating Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all duration-300 z-20 cursor-pointer"
              id="close-modal-btn"
            >
              <X size={18} />
            </button>

            {/* Left Interactive Mockup Live Sandbox Container */}
            <div className="md:col-span-6 flex flex-col gap-4">
              
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                  Interactive Live Sandbox Simulation
                </span>
              </div>

              {/* Dynamic Interactive Render Component inside glass screen */}
              <div className="w-full h-64 md:h-80 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-white/5 flex flex-col justify-between overflow-hidden relative p-4 shadow-inner">
                
                {/* 1. Fintech Terminal Interactive Sandbox */}
                {selectedProject.id === 'fintech-dashboard' && (
                  <div className="w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-white/5 pb-2">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-blue-500" />
                        <span className="text-xs font-mono font-bold text-slate-800 dark:text-white">APEX_TELEMETRY</span>
                      </div>
                      
                      {/* Period tabs interactive */}
                      <div className="flex gap-1 bg-slate-200 dark:bg-white/5 p-0.5 rounded-lg border border-slate-300/30 dark:border-white/5">
                        {(['1W', '1M', '1Y'] as const).map((period) => (
                          <button
                            key={period}
                            onClick={() => setActiveFintechPeriod(period)}
                            className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded ${
                              activeFintechPeriod === period 
                                ? 'bg-blue-600 text-white' 
                                : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {period}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Changing visual SVG charts lines dynamically based on period */}
                    <div className="flex-1 flex items-center justify-center relative mt-2">
                      {activeFintechPeriod === '1W' ? (
                        <svg className="w-full h-32 text-blue-500" viewBox="0 0 100 40">
                          <path d="M0,35 Q15,20 30,30 T60,10 T90,5 T100,2" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
                          <path d="M0,35 Q15,20 30,30 T60,10 T90,5 T100,2 L100,40 L0,40 Z" fill="url(#fintechGrad)" opacity="0.1" />
                        </svg>
                      ) : activeFintechPeriod === '1M' ? (
                        <svg className="w-full h-32 text-blue-500" viewBox="0 0 100 40">
                          <path d="M0,30 Q20,10 40,25 T80,5 T100,12" fill="none" stroke="currentColor" strokeWidth="2" />
                          <path d="M0,30 Q20,10 40,25 T80,5 T100,12 L100,40 L0,40 Z" fill="url(#fintechGrad)" opacity="0.1" />
                        </svg>
                      ) : (
                        <svg className="w-full h-32 text-blue-500" viewBox="0 0 100 40">
                          <path d="M0,38 Q25,30 50,15 T90,2 T100,0" fill="none" stroke="currentColor" strokeWidth="2" />
                          <path d="M0,38 Q25,30 50,15 T90,2 T100,0 L100,40 L0,40 Z" fill="url(#fintechGrad)" opacity="0.1" />
                        </svg>
                      )}
                      
                      <defs>
                        <linearGradient id="fintechGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center border-t border-slate-200/50 dark:border-white/5 pt-2 text-[10px] font-mono">
                      <div>
                        <span className="text-slate-400">Portfolio</span>
                        <p className="font-bold text-slate-800 dark:text-white">$142,482.00</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Net Profit</span>
                        <p className="font-bold text-emerald-500">+24.8%</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Risk Factor</span>
                        <p className="font-bold text-slate-800 dark:text-white">Low</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Infrastructure Monitor Interactive Sandbox */}
                {selectedProject.id === 'saas-analytics' && (
                  <div className="w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-white/5 pb-2">
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-white flex items-center gap-1">
                        <Terminal size={14} className="text-cyan-400" />
                        PULSE_NODE_MANAGER
                      </span>
                      <div className="flex gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          analyticsStatus === 'healthy' ? 'bg-emerald-500' : analyticsStatus === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                        } animate-pulse`}></span>
                        <span className="text-[9px] font-mono uppercase text-slate-400">{analyticsStatus}</span>
                      </div>
                    </div>

                    <div className="my-3 flex flex-col items-center justify-center">
                      <span className="text-3xl md:text-4xl font-mono font-bold text-cyan-400 animate-pulse">{analyticsPing}ms</span>
                      <span className="text-[10px] text-neutral-400 font-mono mt-1">Live Host Latency</span>
                    </div>

                    {/* Interactive controls */}
                    <div className="flex gap-2 border-t border-slate-200/50 dark:border-white/5 pt-3">
                      <button 
                        onClick={() => { setAnalyticsStatus('healthy'); setAnalyticsPing(18); }}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold"
                      >
                        Set Normal
                      </button>
                      <button 
                        onClick={() => { setAnalyticsStatus('warning'); setAnalyticsPing(45); }}
                        className="flex-1 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold"
                      >
                        Simulate Load
                      </button>
                      <button 
                        onClick={() => { setAnalyticsStatus('error'); setAnalyticsPing(120); }}
                        className="flex-1 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold"
                      >
                        Trigger Alert
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. Luxury Headless Shop Interactive Sandbox */}
                {selectedProject.id === 'ecommerce' && (
                  <div className="w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-white/5 pb-2">
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-white">VELOCE_STORE</span>
                      <div className="relative text-indigo-400 flex items-center gap-1 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                        <ShoppingBag size={12} />
                        <span className="text-[9px] font-mono font-bold">{ecommerceCartCount} items</span>
                      </div>
                    </div>

                    <div className="flex-1 flex gap-4 items-center my-3">
                      <div className={`w-24 h-24 rounded-2xl flex items-center justify-center transition-colors duration-500 ${
                        ecommerceColor === 'blue' ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400' :
                        ecommerceColor === 'black' ? 'bg-slate-900 border border-slate-700 text-white' :
                        'bg-slate-100 border border-slate-300 text-slate-800'
                      }`}>
                        <ShoppingBag size={36} />
                      </div>
                      
                      <div className="flex-1 flex flex-col gap-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">Minimalist Leather Tote</h4>
                        <p className="text-[10px] text-slate-400">$295.00</p>
                        
                        <div className="flex gap-2 items-center mt-1">
                          <span className="text-[9px] text-neutral-400 font-mono">Color:</span>
                          <button 
                            onClick={() => setEcommerceColor('blue')}
                            className={`w-3.5 h-3.5 rounded-full bg-blue-500 border-2 ${ecommerceColor === 'blue' ? 'border-white' : 'border-transparent'}`}
                          ></button>
                          <button 
                            onClick={() => setEcommerceColor('black')}
                            className={`w-3.5 h-3.5 rounded-full bg-black border-2 ${ecommerceColor === 'black' ? 'border-white' : 'border-transparent'}`}
                          ></button>
                          <button 
                            onClick={() => setEcommerceColor('white')}
                            className={`w-3.5 h-3.5 rounded-full bg-slate-200 border-2 ${ecommerceColor === 'white' ? 'border-white' : 'border-transparent'}`}
                          ></button>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setEcommerceCartCount(prev => prev + 1)}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-bold"
                    >
                      Add to Shopping Cart
                    </button>
                  </div>
                )}

                {/* 4. Synthetix Art Generation Sandbox */}
                {selectedProject.id === 'ai-art-generator' && (
                  <div className="w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-white/5 pb-2">
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-white flex items-center gap-1">
                        <Sparkles size={12} className="text-purple-400 animate-pulse" /> SYNTHETIX_CORE
                      </span>
                      <span className="text-[8px] font-mono text-neutral-400">SEED: {generatedArtSeed}</span>
                    </div>

                    {/* Changing Visual Frame representation */}
                    <div className={`flex-1 rounded-xl my-2 flex items-center justify-center transition-all duration-700 relative overflow-hidden ${generateAiArtBackground()}`}>
                      {isGeneratingArt ? (
                        <div className="flex flex-col items-center gap-2 text-purple-400 z-10 text-center px-4">
                          <div className="w-6 h-6 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
                          <span className="text-[10px] font-mono animate-pulse">Rendering abstract vector lattices...</span>
                        </div>
                      ) : (
                        <div className="text-center z-10 px-4 text-white">
                          <p className="text-[9px] font-mono opacity-65 italic">"{aiArtPrompt}"</p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={aiArtPrompt}
                        onChange={(e) => setAiArtPrompt(e.target.value)}
                        placeholder="Ubah deskripsi seni..."
                        className="flex-1 px-3 py-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/15 rounded-lg text-[9px] outline-none text-slate-800 dark:text-white"
                      />
                      <button 
                        onClick={triggerArtGeneration}
                        disabled={isGeneratingArt}
                        className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-700 text-white rounded-lg text-[9px] font-bold"
                      >
                        Generate
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Technologies list */}
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200/40 dark:border-white/5 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-mono font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

            {/* Right Information Details Column */}
            <div className="md:col-span-6 flex flex-col justify-between gap-6">
              
              <div className="flex flex-col gap-4">
                
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Proyek Terpilih / {selectedProject.category.toUpperCase()}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-neutral-500">{selectedProject.subtitle}</p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedProject.longDesc}
                </p>

                {/* Specific project key metrics info */}
                <div className="grid grid-cols-3 gap-3 border-t border-b border-slate-200/50 dark:border-white/5 py-4">
                  {selectedProject.metrics.map((metric, idx) => (
                    <div key={idx} className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-slate-400 dark:text-neutral-500 uppercase tracking-wider font-mono">{metric.label}</span>
                      <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">{metric.value}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Trigger Sandbox link */}
              <div className="flex gap-4">
                <button 
                  onClick={() => alert('Demo Langsung: Link simulasi demo dipicu! (Simulator)')}
                  className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-500 hover:scale-101 text-white rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ExternalLink size={14} />
                  Buka Demo Langsung
                </button>
                <button 
                  onClick={() => alert('Membuka basis kode repositori... (Simulator)')}
                  className="px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center cursor-pointer"
                >
                  <Github size={14} />
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
