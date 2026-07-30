import { useState, FormEvent } from 'react';
import { Menu, X, ArrowRight, CheckCircle2 } from 'lucide-react';

const VIDEOS = [
  {
    id: 'golden-hour',
    label: 'Golden Hour',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
  },
  {
    id: 'still-water',
    label: 'Still Water',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
  },
  {
    id: 'deep-woods',
    label: 'Deep Woods',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
  },
  {
    id: 'quiet-dawn',
    label: 'Quiet Dawn',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
  },
];

const NAV_LINKS = ['How It Works', 'Features', 'Pricing', 'Community'];

const STATS = [
  '60+ Deep Sessions',
  '12,000+ Creators',
  '4.8 User Satisfaction',
  'Intentional-First Design',
];

export default function App() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Video switching with 1000ms cooldown
  const handleVideoChange = (index: number) => {
    if (index === activeVideo || isTransitioning) return;
    setIsTransitioning(true);
    setActiveVideo(index);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
    }, 4000);
  };

  // 3rd video (index 2) activates dark mode color `#182C41` for hero content
  const isDarkMode = activeVideo === 2;

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black select-none">
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full">
        {VIDEOS.map((video, index) => (
          <video
            key={video.id}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              activeVideo === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={video.url} type="video/mp4" />
          </video>
        ))}
      </div>

      {/* Transparent PNG Overlay (z-index 1) */}
      <img
        src="https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png"
        alt="Lumora Frame Overlay"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1] animate-train-bob"
      />

      {/* Content Layer (z-index 2) */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 pointer-events-auto">
        {/* Navigation (Top) - Always white text */}
        <nav className="flex items-center justify-between w-full pt-2">
          {/* Logo */}
          <a
            href="#"
            className="text-white italic text-xl sm:text-2xl font-serif tracking-tight hover:opacity-90 transition-opacity"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Lumora
          </a>

          {/* Desktop Nav Links (md+) */}
          <div className="hidden md:flex items-center gap-1.5 liquid-glass rounded-full p-1.5 pl-6 font-sans-system text-sm">
            <div className="flex items-center gap-6 mr-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-white/90 hover:text-white transition-colors cursor-pointer text-sm font-normal"
                >
                  {link}
                </a>
              ))}
            </div>
            <button className="bg-white text-black font-medium px-4 py-1.5 rounded-full hover:bg-white/90 active:scale-95 transition-all text-sm cursor-pointer shadow-sm">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden liquid-glass rounded-full w-10 h-10 text-white flex items-center justify-center relative overflow-hidden cursor-pointer"
          >
            <Menu
              className={`absolute transition-all duration-300 transform ${
                mobileMenuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
              size={20}
            />
            <X
              className={`absolute transition-all duration-300 transform ${
                mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
              size={20}
            />
          </button>
        </nav>

        {/* Hero Content (Centered) */}
        <div className="flex flex-col items-center justify-center text-center my-auto px-2 max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className={`liquid-glass rounded-full px-4 py-1.5 mb-6 text-xs sm:text-sm font-sans-system transition-colors duration-700 ${
              isDarkMode ? 'text-[#182C41]' : 'text-white/90'
            }`}
          >
            Over 10,000 minds already finding their clarity
          </div>

          {/* Heading */}
          <h1
            className={`text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-normal mb-5 transition-colors duration-700 ${
              isDarkMode ? 'text-[#182C41]' : 'text-white'
            }`}
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Clarity in an Endlessly{' '}
            <br className="hidden sm:inline" />
            Noisy Universe
          </h1>

          {/* Subtext */}
          <p
            className={`max-w-xl text-center leading-relaxed font-sans-system text-sm sm:text-base mb-8 transition-colors duration-700 ${
              isDarkMode ? 'text-[#182C41]/80' : 'text-white/80'
            }`}
          >
            Rise above the chaos of pings, infinite scrolling, and relentless demands.
            Discover how to protect your presence and create with intention.
          </p>

          {/* Email Input Form */}
          <form
            onSubmit={handleEmailSubmit}
            className="w-full max-w-[320px] sm:max-w-md mb-8"
          >
            <div className="liquid-glass rounded-full p-1.5 flex items-center justify-between gap-2 shadow-lg">
              {isSubmitted ? (
                <div className="w-full py-2 px-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-sans-system font-medium text-emerald-400">
                  <CheckCircle2 size={16} />
                  <span>You're on the early access list!</span>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Best Email"
                    required
                    className={`bg-transparent border-none outline-none px-4 py-1.5 text-xs sm:text-sm w-full font-sans-system transition-colors duration-700 ${
                      isDarkMode
                        ? 'text-[#182C41] placeholder:text-[#182C41]/60'
                        : 'text-white placeholder:text-white/60'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`shrink-0 font-sans-system font-medium text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95 whitespace-nowrap flex items-center gap-1.5 ${
                      isDarkMode
                        ? 'bg-[#182C41] text-white hover:bg-[#182C41]/90'
                        : 'bg-white text-black hover:bg-white/90'
                    }`}
                  >
                    <span>Get Early Access</span>
                    <ArrowRight size={14} className="hidden sm:inline" />
                  </button>
                </>
              )}
            </div>
          </form>

          {/* Video Switcher */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap font-sans-system text-xs sm:text-sm">
            {VIDEOS.map((video, index) => {
              const isActive = activeVideo === index;
              return (
                <button
                  key={video.id}
                  onClick={() => handleVideoChange(index)}
                  disabled={isTransitioning}
                  className={`py-1 px-1 border-b-2 font-medium transition-all duration-300 cursor-pointer disabled:cursor-not-allowed ${
                    isActive
                      ? isDarkMode
                        ? 'text-[#182C41] border-[#182C41] opacity-100'
                        : 'text-white border-white opacity-100'
                      : isDarkMode
                      ? 'text-[#182C41]/50 border-transparent hover:text-[#182C41]/90'
                      : 'text-white/50 border-transparent hover:text-white/80'
                  }`}
                >
                  {video.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats - Always text-white/70 */}
        <div className="w-full pb-2 pt-4">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-white/70 text-xs sm:text-sm font-sans-system text-center">
            {STATS.map((stat, idx) => (
              <div key={stat} className="flex items-center gap-3 sm:gap-6">
                <span>{stat}</span>
                {idx < STATS.length - 1 && (
                  <span className="hidden sm:inline text-white/30 font-light">|</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col justify-center items-center px-6 transition-opacity duration-300"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Close button top right */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="absolute top-6 right-6 liquid-glass rounded-full w-10 h-10 text-white flex items-center justify-center cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Staggered Navigation Links */}
          <div className="flex flex-col items-center gap-8 mb-12 text-center">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white text-3xl font-serif transform transition-all duration-500 ease-out hover:opacity-80"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  transitionDelay: `${100 + index * 50}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Get Started Button with scale animation */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="bg-white text-black font-sans-system font-medium text-base px-8 py-3 rounded-full hover:bg-white/90 active:scale-95 transition-all duration-500 shadow-lg cursor-pointer"
            style={{
              transitionDelay: `${100 + NAV_LINKS.length * 50}ms`,
              transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            Get Started
          </button>
        </div>
      )}
    </section>
  );
}
