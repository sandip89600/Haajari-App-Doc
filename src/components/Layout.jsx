import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSun, HiMoon, HiSearch, HiMenu, HiX, HiChevronRight } from 'react-icons/hi';
import { FaGooglePlay, FaWhatsapp } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import BackToTop from './BackToTop';
import SearchModal from './SearchModal';

const Layout = ({ children }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll detection for navbar shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close mobile menu on route change & scroll to top
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Screenshots', path: '/screenshots' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Sticky Glassmorphic Navbar */}
      <header
        className={`sticky top-0 z-40 w-full glass-nav transition-all duration-300 no-print ${
          scrolled ? 'shadow-md shadow-slate-900/5 dark:shadow-black/30' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Brand Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-2.5 group">
                <img
                  src="/images/branding/app_icon_512.png"
                  alt="Haajari Manager Logo"
                  className="w-10 h-10 rounded-2xl object-cover shadow-md shadow-brand-orange/25 group-hover:scale-105 transition-transform duration-300"
                />
                <span className="font-sans font-extrabold text-xl md:text-2xl tracking-tight text-brand-navy dark:text-white">
                  Haajari<span className="text-brand-orange">Manager</span>
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition-colors duration-200 relative py-1 hover:text-brand-orange ${
                      isActive ? 'text-brand-orange' : 'text-slate-600 dark:text-slate-300'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="nav-underline"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-orange rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Control Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Global Search */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium transition"
                title="Search docs & FAQs (Ctrl+K)"
                aria-label="Search"
              >
                <HiSearch className="w-4 h-4 text-brand-orange" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden xl:inline px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-700 text-slate-400">
                  ⌘K
                </kbd>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition duration-200"
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme"
              >
                {isDarkMode ? <HiSun className="w-5 h-5 text-amber-400" /> : <HiMoon className="w-5 h-5" />}
              </button>

              {/* Play Store CTA */}
              <div className="hidden md:flex">
                <a
                  href="https://play.google.com/store/apps/details?id=com.haajari.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-brand-orange to-brand-orangeDark text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-md shadow-brand-orange/20 hover:shadow-lg hover:shadow-brand-orange/30 hover:scale-[1.03] active:scale-95 transition-all duration-200 flex items-center gap-2"
                >
                  <FaGooglePlay className="w-3.5 h-3.5" />
                  <span>Get App</span>
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition duration-200"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-slate-200/70 dark:border-slate-800 bg-white dark:bg-brand-navyDeep overflow-hidden shadow-xl"
            >
              <div className="px-4 pt-4 pb-6 space-y-1.5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between p-3 rounded-2xl text-sm font-semibold transition duration-200 ${
                        isActive
                          ? 'bg-brand-orange/10 text-brand-orange'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <HiChevronRight className="w-4 h-4" />
                  </NavLink>
                ))}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.haajari.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-primary w-full py-3 rounded-2xl text-xs"
                  >
                    <FaGooglePlay className="w-4 h-4" />
                    <span>Get on Google Play</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full">{children}</main>

      {/* Footer */}
      <footer className="bg-brand-navy dark:bg-brand-navyDeep text-white py-16 md:py-20 no-print border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 mb-14">
            {/* Column 1: Brand Info & Direct Actions */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <Link to="/" className="flex items-center gap-2.5">
                  <img
                    src="/images/branding/app_icon_512.png"
                    alt="Haajari Manager Logo"
                    className="w-10 h-10 rounded-2xl object-cover shadow-lg shadow-brand-orange/30"
                  />
                  <span className="font-sans font-extrabold text-2xl tracking-tight text-white">
                    Haajari<span className="text-brand-orange">Manager</span>
                  </span>
                </Link>
                <p className="text-sm text-slate-400 mt-4 max-w-sm leading-relaxed">
                  Construction workforce attendance, Site Control, advances &amp; payroll, and Ask HAI AI assistant — built for Contractors, Supervisors, and Workers across India.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.haajari.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-orange hover:bg-brand-orangeDark text-white text-xs font-bold transition shadow-md shadow-brand-orange/20"
                >
                  <FaGooglePlay className="w-3.5 h-3.5" />
                  <span>Google Play</span>
                </a>
                <a
                  href="https://wa.me/917057942248?text=Hello%20Haajari%20Manager%20Support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600 text-emerald-300 hover:text-white text-xs font-bold transition"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>WhatsApp Support</span>
                </a>
              </div>
            </div>

            {/* Column 2: Product */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Product</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link to="/features" className="hover:text-brand-orange transition">Features</Link></li>
                <li><Link to="/screenshots" className="hover:text-brand-orange transition">Screenshots</Link></li>
                <li><Link to="/pricing" className="hover:text-brand-orange transition">Pricing Plans</Link></li>
                <li><Link to="/help-center?category=ai-assistant" className="hover:text-brand-orange transition">Ask HAI AI</Link></li>
                <li><Link to="/help-center?category=site-management" className="hover:text-brand-orange transition">Site Control</Link></li>
                <li><Link to="/help-center?category=salary" className="hover:text-brand-orange transition">Payroll &amp; Advances</Link></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Company</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link to="/about" className="hover:text-brand-orange transition">About Us</Link></li>
                <li><a href="https://www.deepitlabs.in/" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition">Deep IT Labs</a></li>
                <li><Link to="/contact" className="hover:text-brand-orange transition">Contact Us</Link></li>
                <li><Link to="/privacy" className="hover:text-brand-orange transition">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-brand-orange transition">Terms &amp; Conditions</Link></li>
                <li><Link to="/delete-account" className="hover:text-brand-orange transition text-red-400">Delete Account Info</Link></li>
              </ul>
            </div>

            {/* Column 4: Support & Resources */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Support</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link to="/help-center" className="hover:text-brand-orange transition">Help Center</Link></li>
                <li><Link to="/quick-help" className="hover:text-brand-orange transition">Quick Help &amp; FAQ</Link></li>
                <li><Link to="/help-center?category=account&article=how-to-login" className="hover:text-brand-orange transition">Login Help</Link></li>
                <li><Link to="/help-center?category=troubleshooting" className="hover:text-brand-orange transition">Troubleshooting</Link></li>
                <li><Link to="/blog" className="hover:text-brand-orange transition">Blog &amp; Tutorials</Link></li>
              </ul>
            </div>

            {/* Column 5: Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Google Play</span>
                  <a href="https://play.google.com/store/apps/details?id=com.haajari.app" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition font-medium">
                    Play Store App
                  </a>
                </li>
                <li>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Phone &amp; WhatsApp</span>
                  <a href="tel:+917057942248" className="hover:text-brand-orange transition font-medium">
                    +91 70579 42248
                  </a>
                </li>
                <li>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Support Email</span>
                  <a href="mailto:info.haajariapp@gmail.com" className="hover:text-brand-orange transition font-medium">
                    info.haajariapp@gmail.com
                  </a>
                </li>
                <li>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Support Hours</span>
                  <span className="text-slate-300 font-medium">Mon – Sat, 9 AM – 7 PM IST</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div>&copy; {new Date().getFullYear()} Haajari Manager. All rights reserved.</div>
            <div className="flex items-center gap-1.5 font-medium">
              <span>Powered by</span>
              <a href="https://www.deepitlabs.in/" target="_blank" rel="noreferrer" className="text-brand-orange hover:underline font-semibold">
                Deep IT Labs
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Utilities */}
      <BackToTop />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};

export default Layout;
