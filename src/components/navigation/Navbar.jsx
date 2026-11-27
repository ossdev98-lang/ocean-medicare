import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Mail, Menu, Phone, X } from 'lucide-react';
import { companyInfo } from '../../data/certificates';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Quality & Certifications', href: '/certifications' },
  { name: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const isActive = (href) => location.pathname === href;

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 text-white backdrop-blur-xl transition-all duration-300 ${
          isScrolled ? 'bg-navy-deep/95 shadow-glass' : 'bg-navy-deep/90'
        }`}
      >
        <div className="container-max flex h-20 items-center justify-between gap-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            onClick={closeMobileMenu}
            aria-label="Ocean Care Home"
          >
            <img
              src="/assets/logo/logo.png"
              alt="Ocean Care"
              width={150}
              height={50}
              className="h-[50px] w-[150px] object-contain brightness-150"
            />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href) ? 'text-cyan-secondary' : 'text-white/80 hover:text-white'
                }`}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-cyan-primary" />
                )}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 inline-flex items-center gap-2 rounded-xl bg-cyan-primary px-5 py-3 text-sm font-bold text-navy-deep transition hover:bg-cyan-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-secondary"
            >
              Get In Touch <ChevronRight size={16} strokeWidth={2} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            className="rounded-lg p-2 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-secondary lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 top-20 z-50 flex h-[calc(100dvh-5rem)] flex-col border-t border-white/10 bg-navy-deep/95 text-white shadow-2xl backdrop-blur-xl sm:left-auto sm:w-[min(100vw,24rem)] lg:hidden"
          >
            <div className="flex-1 space-y-2 overflow-y-auto p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMobileMenu}
                  className={`block rounded-xl px-5 py-4 font-medium transition ${
                    isActive(link.href)
                      ? 'bg-cyan-primary/15 text-cyan-secondary'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}

              <div className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-secondary">Contact</p>
                <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-3 text-sm text-white/85">
                  <Phone size={16} className="text-cyan-secondary" />
                  {companyInfo.phone}
                </a>
                <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 text-sm text-white/85">
                  <Mail size={16} className="text-cyan-secondary" />
                  {companyInfo.email}
                </a>
              </div>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-primary px-5 py-4 font-bold text-navy-deep transition hover:bg-cyan-secondary"
              >
                Get In Touch <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
