import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  AlertCircle,
  Layout,
  Users,
  CreditCard,
  Settings,
  Globe,
  Eye,
  BookOpen,
  FastForward,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  Menu,
  X,
  ImageIcon,
  User,
  Mail,
  Code,
  Layers,
  Database,
  Target
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────
interface Slide {
  title: string;
  icon: React.ReactNode;
  content: string[];
  accent: string; // tailwind accent color class (bg)
  accentText: string; // tailwind text color class
  images?: string[]; // 0‒3 image URLs (optional)
  isIntro?: boolean;
}

// ─── Data ────────────────────────────────────────────────
const slides: Slide[] = [
  {
    title: 'Introduction',
    icon: <User className="w-6 h-6" />,
    content: [],
    accent: 'bg-blue-500',
    accentText: 'text-blue-500',
    images: ['me.jpg'], 
    isIntro: true,
  },
  {
    title: 'Overview',
    icon: <Rocket className="w-6 h-6" />,
    content: ['Platform updates', 'New features', "What's next"],
    accent: 'bg-blue-500',
    accentText: 'text-blue-500',
    images: ['team1.svg'],
  },
  {
    title: 'Previous Challenges',
    icon: <AlertCircle className="w-6 h-6" />,
    content: [
      'Many Telegram groups',
      'Hard to track students',
      'Content not organized',
      'High workload',
    ],
    accent: 'bg-rose-500',
    accentText: 'text-rose-500',
    images: ['groups.png'],
  },
  {
    title: 'Platform Redesign',
    icon: <Layout className="w-6 h-6" />,
    content: ['New clean design', 'Better navigation', 'Easier access', 'Faster usage'],
    accent: 'bg-violet-500',
    accentText: 'text-violet-500',
    images: ['login.png', 'control.png', 'courseoffer.png'],
  },
  {
    title: 'Employee Management',
    icon: <Users className="w-6 h-6" />,
    content: [
      'Holiday section',
      'Financial settlements',
      'Payment tracking',
      'Better profile page',
    ],
    accent: 'bg-emerald-500',
    accentText: 'text-emerald-500',
    images: ['Holiday.png','settelment.png','payment.png'],
  },
  {
    title: 'Trainer Flexibility',
    icon: <Briefcase className="w-6 h-6" />,
    content: ['Add installment plans', 'More control for trainers', 'Easier student handling'],
    accent: 'bg-amber-500',
    accentText: 'text-amber-500',
    images: ['training.png','student.png','add.png'], // إضافة صورة د
  },
  {
    title: 'Student & Payments',
    icon: <CreditCard className="w-6 h-6" />,
    content: [
      'Multi-course registration',
      'Payment review step',
      'Verify receipts',
      'Accurate system',
    ],
    accent: 'bg-indigo-500',
    accentText: 'text-indigo-500',
    images: ['multi.png','payments.png','verification.png'],
  },
  {
    title: 'General Improvements',
    icon: <Settings className="w-6 h-6" />,
    content: ['Change password feature 😄', 'Better performance', 'Less manual work'],
    accent: 'bg-slate-500',
    accentText: 'text-slate-500',
    images: ['pass.png'],
  },
  {
    title: 'Landing Page (In Progress)',
    icon: <Globe className="w-6 h-6" />,
    content: ['Show courses', 'Show academy info', 'Easy registration', 'Direct subscription'],
    accent: 'bg-cyan-500',
    accentText: 'text-cyan-500',
    images: ['landing.png'],
  },
  {
    title: 'Supervision & Evaluation (Plan)',
    icon: <Eye className="w-6 h-6" />,
    content: [
      'Track trainer activity',
      'Task follow-up',
      'Clear evaluation system',
      'Better performance control',
    ],
    accent: 'bg-amber-600',
    accentText: 'text-amber-600',
    images: ['supervision.png'],
  },
  {
    title: 'Learning Experience (Plan)',
    icon: <BookOpen className="w-6 h-6" />,
    content: [
      'Move away from Telegram',
      'Learning inside platform',
      'Track student progress',
      'Access materials anytime',
    ],
    accent: 'bg-teal-500',
    accentText: 'text-teal-500',
    images : ['experience.jpg']
  },
  {
    title: 'Future Vision',
    icon: <FastForward className="w-6 h-6" />,
    content: [
      'All-in-one platform',
      'Students + trainers + admins',
      'Better organization',
      'Scalable system',
    ],
    accent: 'bg-pink-500',
    accentText: 'text-pink-500',
    images: ['vision.avif'],
  },
  {
    title: 'Conclusion',
    icon: <CheckCircle className="w-6 h-6" />,
    content: ['Easier workflow', 'Better student experience', 'More organized system' , 'Any Questions ? 🥳'],
    accent: 'bg-green-600',
    accentText: 'text-green-600',
    images: ['77.jpg'],
  },
];

// ─── Slide animation variants ────────────────────────────
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.96,
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.35, ease: [0, 0, 0.58, 1] as const },
  }),
};

// ─── Image showcase (separate panel beside card) ────────
const imageShowcaseVariants = {
  enter: { opacity: 0, x: 60, scale: 0.92 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: 60, scale: 0.92 },
};

function ImageShowcase({ images, accent }: { images: string[]; accent: string }) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  if (!images || images.length === 0) return null;

  const imgClass =
    'w-full object-contain bg-black/20 p-1 cursor-pointer transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-110';

  return (
    <>
      {/* Lightbox overlay */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setLightboxSrc(null)}
          >
            <motion.img
              src={lightboxSrc}
              alt="Preview"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
            {/* Close hint */}
            <span className="absolute top-6 right-8 text-white/50 text-sm font-medium">
              Click anywhere to close
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={images.join(',')}
        variants={imageShowcaseVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.12 }}
        className="w-full max-w-lg flex flex-col gap-4"
      >
        {/* Header label */}
        <div className="flex items-center gap-2 mb-1">
          <ImageIcon className="w-4 h-4 text-white/30" />
          <span className="text-xs font-medium text-white/30 uppercase tracking-widest">
            Demo Preview
          </span>
        </div>

        {/* Images container */}
        {images.length === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/30 bg-white/5"
          >
            <img
              src={images[0]}
              alt="Feature demo"
              className={`${imgClass} h-[520px]`}
              onClick={() => setLightboxSrc(images[0])}
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <Eye className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className={`absolute inset-x-0 bottom-0 h-1.5 ${accent} pointer-events-none`} />
          </motion.div>
        )}

        {images.length === 2 && (
          <div className="flex flex-col gap-4">
            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/20 bg-white/5"
              >
                <img
                  src={src}
                  alt={`Feature demo ${i + 1}`}
                  className={`${imgClass} h-64`}
                  onClick={() => setLightboxSrc(src)}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div
                  className={`absolute inset-x-0 bottom-0 h-1 ${accent} opacity-60 pointer-events-none`}
                />
              </motion.div>
            ))}
          </div>
        )}

        {images.length >= 3 && (
          <div className="flex flex-col gap-4">
            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/30 bg-white/5"
            >
              <img
                src={images[0]}
                alt="Feature demo 1"
                className={`${imgClass} h-80`}
                onClick={() => setLightboxSrc(images[0])}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <Eye className="w-5 h-5 text-white" />
                </div>
              </div>
              <div
                className={`absolute inset-x-0 bottom-0 h-1 ${accent} opacity-60 pointer-events-none`}
              />
            </motion.div>
            {/* Two smaller images */}
            <div className="grid grid-cols-2 gap-4">
              {images.slice(1, 3).map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42 + i * 0.1, duration: 0.5 }}
                  className="relative group rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-black/20 bg-white/5"
                >
                  <img
                    src={src}
                    alt={`Feature demo ${i + 2}`}
                    className={`${imgClass} h-40`}
                    onClick={() => setLightboxSrc(src)}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <div className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div
                    className={`absolute inset-x-0 bottom-0 h-1 ${accent} opacity-40 pointer-events-none`}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}

// ─── Main Presentation ──────────────────────────────────
const Presentation = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (index === activeStep || index < 0 || index >= slides.length) return;
      setDirection(index > activeStep ? 1 : -1);
      setActiveStep(index);
      setSidebarOpen(false);
    },
    [activeStep]
  );

  const next = useCallback(() => goTo(activeStep + 1), [activeStep, goTo]);
  const prev = useCallback(() => goTo(activeStep - 1), [activeStep, goTo]);

  // keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev();
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev]);

  // Image Preloading Effect
  useEffect(() => {
    const allImages = Array.from(new Set(slides.flatMap((s) => s.images || [])));
    if (allImages.length === 0) return;

    const preloadSequentially = async () => {
      // Small delay (1s) to ensure initial render & profile photo have priority
      await new Promise((res) => setTimeout(res, 1000));

      for (const src of allImages) {
        // Skip calling new Image() for the profile pic as it's already in the DOM <img> tag
        if (slides[0].isIntro && src === slides[0].images?.[0]) continue;

        await new Promise((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = resolve; // Move to next even if this one fails
        });
      }
    };

    preloadSequentially();
  }, []);

  const slide = slides[activeStep];
  const isIntro = !!slide.isIntro;
  const hasImages = slide.images && slide.images.length > 0 && !isIntro;
  const progress = ((activeStep + 1) / slides.length) * 100;

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 font-sans overflow-hidden select-none">
      {/* ── Sidebar toggle (mobile / always visible) ─── */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-5 left-5 z-50 p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all duration-200"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* ── Overlay ─── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar Panel ─── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 w-72 z-40 bg-gray-900/95 backdrop-blur-xl border-r border-white/5 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 pt-16">
              <h1 className="text-lg font-bold text-white tracking-tight">Platform Update</h1>
              <p className="text-xs text-white/40 mt-0.5">Employee Briefing</p>
            </div>

            {/* Slide list */}
            <nav className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
              {slides.map((s, i) => {
                const isActive = activeStep === i;
                return (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 mb-1 rounded-xl text-left transition-all duration-200
                      ${
                        isActive
                          ? 'bg-white/10 text-white shadow-lg shadow-white/5'
                          : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                      }
                    `}
                  >
                    {/* Accent dot */}
                    <span
                      className={`flex-shrink-0 w-2 h-2 rounded-full ${isActive ? s.accent : 'bg-white/20'} transition-colors duration-200`}
                    />
                    <span className="text-[13px] font-medium truncate">
                      {i + 1}. {s.title}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Footer counter */}
            <div className="p-4 border-t border-white/5 text-center">
              <span className="text-xs text-white/30">
                {activeStep + 1} / {slides.length}
              </span>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Main Content Area ─── */}
      <div className="flex-1 flex flex-col relative">
        {/* Top bar – slide counter & dots */}
        <div className="absolute top-5 right-6 z-20 flex items-center gap-2">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`
                  rounded-full transition-all duration-300
                  ${
                    i === activeStep
                      ? `w-6 h-2 ${slide.accent}`
                      : 'w-2 h-2 bg-white/15 hover:bg-white/30'
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* Slide Content */}
        <div className="flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-20 py-12">
          <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className={`w-full flex items-center justify-center gap-12 ${
                  isIntro ? 'max-w-5xl' : hasImages ? 'max-w-7xl' : 'max-w-2xl'
                }`}
              >
                {/* Glass card */}
                <div
                  className={`relative bg-white/[0.06] backdrop-blur-2xl border border-white/10 rounded-3xl p-10 sm:p-14 shadow-2xl shadow-black/20 transition-all duration-500 origin-center ${
                    hasImages ? 'flex-1 min-w-0' : 'w-full'
                  } ${isIntro ? 'scale-90' : ''}`}
                >
                {/* Accent glow */}
                <div
                  className={`absolute -top-px left-10 right-10 h-[2px] ${slide.accent} rounded-full opacity-60`}
                />

                {slide.isIntro ? (
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full">
                    {/* Left Column: Profile & Bio */}
                    <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/10 overflow-hidden mb-6 shadow-2xl shadow-blue-500/20 bg-gray-800 flex items-center justify-center">
                        <img 
                          src={slide.images?.[0]} 
                          alt="Sadeg Ashour" 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                             // Fallback in case profile.jpg doesn't exist
                            (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Sadeg+Ashour&background=0D8ABC&color=fff&size=200';
                          }}
                        />
                      </div>
                      <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-2">
                        Sadeg Ashour
                      </h1>
                      <p className="text-blue-400 font-medium text-lg md:text-xl tracking-wide mb-3">
                        Technical Engineer | Platform Developer
                      </p>
                      <div className="flex items-center justify-center lg:justify-start gap-2 text-white/50 mb-6 font-mono text-sm group cursor-pointer hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                        <span>sadeg.ashour@email.com</span>
                      </div>
                      <div className="text-white/70 leading-relaxed text-sm md:text-base border-t border-white/10 pt-6">
                        <p>
                          Technical Engineer specialized in building and managing web platforms. Focused on creating scalable systems that improve workflow, organization, and user experience, especially in educational and management systems.
                        </p>
                      </div>
                    </div>
                    
                    {/* Right Column: Skills & Projects */}
                    <div className="flex-1 flex flex-col gap-6 lg:pl-8 lg:border-l lg:border-white/10">
                      <div>
                        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Code className="w-4 h-4" /> Key Skills
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            { name: "Web Dev (.NET/Blazor)", icon: <Globe className="w-4 h-4 text-blue-400" /> },
                            { name: "System Architecture", icon: <Layers className="w-4 h-4 text-violet-400" /> },
                            { name: "Platform Management", icon: <Settings className="w-4 h-4 text-emerald-400" /> },
                            { name: "Payment Integration", icon: <CreditCard className="w-4 h-4 text-amber-400" /> },
                            { name: "Database Management", icon: <Database className="w-4 h-4 text-rose-400" /> },
                          ].map((skill, idx) => (
                             <div key={idx} className="flex items-center gap-2.5 text-white/80 text-sm bg-white/5 p-2 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                                {skill.icon}
                                <span>{skill.name}</span>
                             </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" /> Project Highlight
                        </h3>
                        <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-violet-500/10 border border-blue-500/20 p-5 rounded-xl block hover:border-blue-500/40 transition-colors">
                          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
                          <h4 className="text-white font-medium mb-1.5 opacity-90">MET Management Platform</h4>
                          <p className="text-white/60 text-sm leading-relaxed">
A web platform that centralizes student, financial, and staff management, improving organization, tracking, and decision-making within the academy.
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest flex items-center gap-2 mb-3 mt-1">
                          <Target className="w-4 h-4" /> Focus Areas
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {["Process Automation", "UX Improvement", "Scalable Design"].map((focus, idx) => (
                            <span key={idx} className="text-[11px] font-medium text-blue-200/90 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                              {focus}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Icon + Title */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className={`p-3 rounded-2xl bg-white/10 ${slide.accentText}`}>
                        {slide.icon}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/30 uppercase tracking-widest mb-1">
                          Slide {activeStep}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                          {slide.title}
                        </h2>
                      </div>
                    </div>

                    {/* Bullet points */}
                    <ul className="space-y-4">
                      {slide.content.map((item, i) => (
                        <motion.li
                          key={i}
                          custom={i}
                          variants={itemVariants}
                          initial="hidden"
                          animate="visible"
                          className="flex items-center gap-3 text-white/75 text-base sm:text-lg"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${slide.accent} flex-shrink-0`} />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* Image showcase panel (beside the card) */}
              {hasImages && <ImageShowcase images={slide.images!} accent={slide.accent} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom navigation bar ─── */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 sm:px-10 py-5">
          {/* Progress */}
          <div className="flex items-center gap-3">
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className={`h-full ${slide.accent} rounded-full`}
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <span className="text-xs text-white/30 font-medium tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Arrow buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              disabled={activeStep === 0}
              className="group p-3 rounded-xl bg-white/5 border border-white/10 text-white/50 
                         hover:bg-white/10 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed 
                         transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={next}
              disabled={activeStep === slides.length - 1}
              className={`group p-3 rounded-xl ${slide.accent} text-white shadow-lg 
                          hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed 
                          transition-all duration-200`}
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Full-width thin progress line at very bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5">
          <motion.div
            className={`h-full ${slide.accent}`}
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Presentation;
