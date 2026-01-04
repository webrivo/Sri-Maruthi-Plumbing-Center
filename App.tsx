import React, { useState, useEffect, useRef, memo } from 'react';
import { 
  Wrench, Droplets, Hammer, Phone, ArrowRight, CheckCircle2, 
  Clock, ShieldCheck, MapPin, Star, Menu, X, ChevronDown 
} from 'lucide-react';

/**
 * UTILITIES & HOOKS
 */

// Hook for Intersection Observer (Scroll Reveal)
const useOnScreen = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, isVisible] as const;
};

// Smooth Scroll Handler
const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Data: Images provided by user
const IMAGES = [
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-wy63v4qqu5.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-2ql9w091we.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-xbezin0pr8.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-1f3j1c12ib.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-tgln1dg2mq.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-bu39sf21cd.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-td84e0jbbb.jpg",
  "https://images.jdmagicbox.com/v2/comp/bangalore/j8/080pxx80.xx80.201127142744.g7j8/catalogue/sri-maruthi-plumbing-center-ullalu-bangalore-plumbers-4kh7o0bec9.jpg"
];

/**
 * COMPONENTS
 */

// Brand Logo Component
const Logo = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M50 5C50 5 15 45 15 65C15 84.33 30.67 100 50 100C69.33 100 85 84.33 85 65C85 45 50 5 50 5Z" fill="#2563EB"/>
    <path d="M50 35V85" stroke="white" strokeWidth="8" strokeLinecap="round"/>
    <path d="M25 60H75" stroke="white" strokeWidth="8" strokeLinecap="round"/>
  </svg>
);

// 1. Preloader Reveal
const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [shouldRender, setShouldRender] = useState(true);
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHiding(true);
      setTimeout(() => {
        setShouldRender(false);
        onComplete();
      }, 1000); // Wait for animation
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 transition-transform duration-1000 ease-in-out ${isHiding ? '-translate-y-full pointer-events-none' : 'translate-y-0'}`}>
      <div className="text-center px-4">
        <div className="w-24 h-24 mx-auto mb-6 animate-bounce">
          <Logo />
        </div>
        <h1 className="text-3xl md:text-6xl font-black text-white tracking-tighter animate-pulse uppercase">
          Sri Maruthi Plumbing Center
        </h1>
        <div className="mt-8 h-1 w-32 bg-blue-500 mx-auto rounded-full overflow-hidden">
          <div className="h-full bg-white w-full animate-progress origin-left"></div>
        </div>
      </div>
    </div>
  );
};

// 2. Navigation (Glassmorphism 2.0)
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    handleScroll(e, id);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className={`mx-auto max-w-7xl px-6 transition-all duration-300 ${scrolled ? 'w-[95%] rounded-full border border-white/20 bg-white/70 backdrop-blur-xl shadow-lg' : 'w-full bg-transparent'} relative z-50`}>
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 flex-shrink-0">
              <Logo />
            </div>
            <span className="text-sm md:text-xl font-bold tracking-tight text-slate-900 leading-tight">Sri Maruthi Plumbing Center</span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            {['Services', 'Projects', 'Process', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => handleScroll(e, item.toLowerCase())}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative z-50"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleScroll(e, 'contact')}
              className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform relative z-50"
            >
              Book Now
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-slate-800 focus:outline-none relative z-50">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white/95 backdrop-blur-3xl z-40 transition-all duration-500 ${isOpen ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'} lg:hidden flex flex-col items-center justify-center space-y-8`}>
        {['Services', 'Projects', 'Process', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={(e) => handleNavClick(e, item.toLowerCase())} 
            className="text-3xl font-bold text-slate-900 hover:text-blue-600 transition-colors"
          >
            {item}
          </a>
        ))}
        <a 
          href="#contact" 
          onClick={(e) => handleNavClick(e, 'contact')}
          className="bg-blue-600 text-white px-8 py-3 rounded-full text-xl font-medium hover:scale-105 transition-transform shadow-lg"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
};

// 3. Hero (Particle Animations + Kinetic Type)
const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Abstract Background Particles/Shapes - LOW Z-INDEX */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-[120px] animate-float delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Premium Plumbing Services</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
            FLOW <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">CONTROL</span> <br/>
            MASTERY
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-lg mb-12 leading-relaxed">
            Award-winning plumbing solutions in Bangalore. We blend engineering precision with aesthetic finishes for homes that flow perfectly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 relative z-20">
            <a 
              href="#contact" 
              onClick={(e) => handleScroll(e, 'contact')}
              className="cursor-pointer group relative px-8 py-4 bg-slate-900 text-white rounded-full overflow-hidden transition-transform active:scale-95 inline-flex justify-center items-center hover:bg-slate-800"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative font-medium flex items-center z-10">
                Schedule Visit <ArrowRight className="ml-2 w-4 h-4" />
              </span>
            </a>
            <a 
              href="#projects" 
              onClick={(e) => handleScroll(e, 'projects')}
              className="cursor-pointer px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-full font-medium hover:bg-slate-50 transition-colors shadow-sm text-center relative z-20"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>

      {/* Kinetic Typography Marquee */}
      <div className="absolute bottom-0 left-0 w-full bg-slate-900 py-6 overflow-hidden rotate-1 scale-105 origin-bottom-left pointer-events-none z-0">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-4xl font-black text-white/20 mx-8 uppercase">
              Repair • Installation • Maintenance • Leak Detection •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Bento Grid Services (Bento UI)
const BentoGrid = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <section id="services" className="py-24 bg-white relative scroll-mt-28 z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">Our Expertise</h2>
          <div className="h-1 w-20 bg-blue-600"></div>
        </div>

        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-[800px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          
          {/* Large Card 1 */}
          <div className="group md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl bg-slate-100 border border-slate-200">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
            <img src={IMAGES[0]} alt="Plumbing Work" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-3 w-fit mb-4">
                <Wrench className="text-white w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Emergency Repairs</h3>
              <p className="text-slate-200 text-sm">24/7 Rapid response for leaks, bursts, and blockages.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group md:col-span-1 md:row-span-1 bg-blue-600 rounded-3xl p-6 text-white flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <Droplets size={100} />
             </div>
             <ShieldCheck className="w-8 h-8 mb-4" />
             <div>
               <h3 className="text-xl font-bold">Leak Detection</h3>
               <p className="text-blue-100 text-xs mt-2">Advanced acoustic technology.</p>
             </div>
          </div>

          {/* Card 3 */}
          <div className="group md:col-span-1 md:row-span-2 relative overflow-hidden rounded-3xl bg-slate-100 border border-slate-200">
             <img src={IMAGES[4]} alt="Fittings" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
             <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors"></div>
             <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold text-white">Bathroom Fittings</h3>
             </div>
          </div>

          {/* Card 4 */}
          <div className="group md:col-span-2 md:row-span-1 bg-slate-50 border border-slate-200 rounded-3xl p-8 flex items-center justify-between">
             <div>
               <h3 className="text-2xl font-bold text-slate-900">Commercial Plumbing</h3>
               <p className="text-slate-500 mt-2">Large scale contracts for offices & apartments.</p>
             </div>
             <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <ArrowRight className="w-6 h-6 text-slate-900" />
             </div>
          </div>

          {/* Card 5 */}
          <div className="group md:col-span-1 md:row-span-1 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-center items-center text-center hover:shadow-xl transition-shadow">
             <Clock className="w-10 h-10 text-blue-600 mb-3" />
             <h3 className="font-bold text-slate-900">On-Time Service</h3>
          </div>
          
           {/* Card 6 */}
           <a 
              href="#projects" 
              onClick={(e) => handleScroll(e, 'projects')}
              className="group md:col-span-1 md:row-span-1 relative overflow-hidden rounded-3xl cursor-pointer block"
            >
             <img src={IMAGES[7]} alt="Drilling" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
             <div className="absolute inset-0 bg-blue-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-bold">View Projects</span>
             </div>
          </a>

        </div>
      </div>
    </section>
  );
};

// 5. Horizontal Scroll Projects (Gallery) - Sticky Pin Implementation
const HorizontalGallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Safety and Mobile Check
      if (!sectionRef.current || !trackRef.current) return;
      
      // On mobile (width < 768), disable the transform completely
      if (window.innerWidth < 768) {
        trackRef.current.style.transform = 'none';
        return;
      }

      const section = sectionRef.current;
      const { top } = section.getBoundingClientRect();
      const height = section.offsetHeight;
      const windowHeight = window.innerHeight;

      // Logic:
      // When 'top' is 0, we are at the start of the sticky section.
      // We want to animate from 0% to X% as we scroll down the height of the section.
      
      // 'top' becomes negative as we scroll down.
      const scrollDistance = -top;
      const maxDistance = height - windowHeight;
      
      // Calculate normalized progress (0 to 1)
      let progress = 0;
      if (scrollDistance > 0 && scrollDistance <= maxDistance) {
        progress = scrollDistance / maxDistance;
      } else if (scrollDistance > maxDistance) {
        progress = 1;
      }

      // Move the track to the left. 
      // We assume the track is wider than the screen.
      // -65% shift usually reveals enough content for a strip of this size.
      trackRef.current.style.transform = `translateX(-${progress * 65}%)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Initial check
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      // Desktop: 300vh height to create scroll space. Mobile: Auto height.
      className="relative bg-slate-950 text-white md:h-[300vh] py-12 md:py-0 scroll-mt-28 z-10" 
    >
      {/* Sticky Container - Pins to screen on Desktop */}
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden flex flex-col justify-center">
        
        {/* Header - Absolute on Desktop to stay put */}
        <div className="container mx-auto px-6 mb-8 md:mb-12 flex items-end justify-between md:absolute md:top-28 md:left-0 md:right-0 md:z-10 pointer-events-none">
          <h2 className="text-3xl md:text-6xl font-black tracking-tighter">RECENT<br/>WORKS</h2>
          <div className="hidden md:flex items-center space-x-2 text-sm text-slate-400 animate-pulse">
             <span>Scroll Down</span> <ArrowRight className="w-4 h-4 rotate-90" />
          </div>
        </div>
        
        {/* Moving Track */}
        <div 
          ref={trackRef}
          // Desktop: Row layout, fixed width (w-max). Mobile: Grid layout 2 cols.
          className="grid grid-cols-2 gap-3 px-4 md:flex md:flex-row md:gap-8 md:px-12 w-full md:w-max md:items-center will-change-transform"
        >
          {IMAGES.slice(0, 6).map((img, idx) => (
            <div key={idx} className="w-full h-40 md:w-[600px] md:h-[600px] relative rounded-2xl md:rounded-3xl overflow-hidden group flex-shrink-0 border border-slate-800">
              <img 
                src={img} 
                alt={`Project ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-8">
                 <p className="text-[10px] md:text-xs font-mono text-blue-400 mb-1 md:mb-2">PROJECT 0{idx + 1}</p>
                 <h3 className="text-lg md:text-2xl font-bold leading-tight">Residential Fitting</h3>
                 <p className="text-slate-400 text-xs md:text-sm mt-1 md:mt-2">Ullalu, Bangalore</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 6. Sticky Card Stacking (Process)
const StickyProcess = () => {
  const steps = [
    { num: '01', title: 'Consultation', desc: 'We inspect the site and understand your specific requirements.', color: 'bg-slate-50' },
    { num: '02', title: 'Strategy', desc: 'Designing the optimal piping layout for efficiency and longevity.', color: 'bg-blue-50' },
    { num: '03', title: 'Execution', desc: 'Precision installation using high-grade materials and tools.', color: 'bg-slate-100' },
    { num: '04', title: 'Quality Check', desc: 'Rigorous pressure testing to ensure zero leaks.', color: 'bg-blue-100' },
  ];

  return (
    <section id="process" className="py-24 bg-white scroll-mt-28 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Our Process</h2>
        
        <div className="relative">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`sticky top-32 mb-8 mx-auto max-w-4xl p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 ${step.color} transform transition-transform`}
              style={{ top: `${150 + (idx * 20)}px` }} // Staggered sticky top
            >
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <span className="text-6xl font-black text-slate-200">{step.num}</span>
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">{step.title}</h3>
                  <p className="text-slate-600 text-lg">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 7. Testimonials (Glassmorphism Cards)
const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden z-10">
      {/* Background Noise */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Client Stories</h2>
          <div className="flex space-x-2 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
            <span className="text-white ml-2 font-medium">5.0 Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <p className="text-slate-300 mb-6 italic">"Excellent service provided by Sri Maruthi Plumbing. They fixed a complex leak that others couldn't find. Highly professional."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
                <div>
                  <h4 className="text-white font-bold">Client Name</h4>
                  <p className="text-slate-500 text-sm">Bangalore Resident</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 8. Contact (Neumorphism & Magnetic Buttons)
const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 scroll-mt-28 z-10 relative">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Get in Touch</h2>
        <p className="text-slate-500 mb-12 max-w-2xl mx-auto">Ready to start your project? Contact us for a free consultation.</p>
        
        <div className="grid grid-cols-2 gap-4 md:flex md:flex-row md:justify-center md:gap-8 max-w-4xl mx-auto">
          {/* Phone Card */}
          <a href="tel:8123911985" className="flex-1 bg-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group border border-slate-100 flex flex-col justify-between cursor-pointer">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-blue-600 transition-colors duration-300">
              <Phone className="w-6 h-6 md:w-8 md:h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <h3 className="text-lg md:text-2xl font-bold text-slate-900 mb-1 md:mb-2">Call Us</h3>
              <p className="text-lg md:text-3xl text-blue-600 font-black tracking-tight my-2 md:my-4 break-words">81239 11985</p>
              <p className="text-xs md:text-sm text-slate-400">24/7 Support</p>
            </div>
          </a>

          {/* Address Card */}
          <div className="flex-1 bg-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-between items-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
              <MapPin className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg md:text-2xl font-bold text-slate-900 mb-1 md:mb-2">Visit Us</h3>
              <p className="text-base md:text-xl text-slate-700 font-medium my-1 md:my-2">Ullalu</p>
              <p className="text-xs md:text-sm text-slate-400">Bangalore, India</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

// 9. Footer (Minimalist)
const Footer = () => (
  <footer className="bg-white border-t border-slate-100 py-12 relative z-10">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter mb-4 uppercase">Sri Maruthi Plumbing Center</h2>
      <div className="flex justify-center gap-6 mb-8 flex-wrap">
        {['Services', 'Projects', 'Process', 'Contact'].map(l => (
          <a 
            key={l} 
            href={`#${l.toLowerCase()}`} 
            onClick={(e) => handleScroll(e, l.toLowerCase())}
            className="text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            {l}
          </a>
        ))}
      </div>
      <p className="text-xs text-slate-400">Designed with precision. All rights reserved.</p>
    </div>
  </footer>
);

/**
 * MAIN APP COMPONENT
 */
const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <style>{`
        @keyframes float { 
          0%, 100% { transform: translateY(0px); } 
          50% { transform: translateY(-20px); } 
        }
        @keyframes marquee { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        }
        @keyframes progress { 
          0% { transform: scaleX(0); } 
          100% { transform: scaleX(1); } 
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-marquee { animation: marquee 30s linear infinite; }
        .animate-progress { animation: progress 2s ease-out forwards; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Noise Overlay Global - Lowered Z-index (0) to ensure it sits behind all interactive content (z-10+) */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <Preloader onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900 relative">
          <Navbar />
          <Hero />
          <BentoGrid />
          <StickyProcess />
          <HorizontalGallery />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
};

export default App;