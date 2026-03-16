import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Ana Sayfa', href: '#home' },
    { label: 'Hizmetlerimiz', href: '#services' },
    { label: 'Menülerimiz', href: '#menu' },
    { label: 'Hakkımızda', href: '#about' },
    { label: 'İletişim', href: '#contact' }
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-[#1A1A1A] backdrop-blur-md shadow-lg'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Name */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              YSA Catering
            </h1>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 font-inter text-sm font-medium transition-colors duration-200 hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Call Button & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            {/* Call Button - Desktop */}
            <a
              href="tel:+1234567890"
              className="hidden md:flex items-center space-x-2 px-4 py-2 border border-gray-500 text-gray-300 rounded hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">+1 (234) 567-890</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-300 font-inter text-sm font-medium px-2 py-2 rounded hover:bg-[#2A2A2A] hover:text-[#D4AF37] transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+1234567890"
                className="flex items-center space-x-2 px-2 py-2 text-gray-300 rounded hover:bg-[#2A2A2A] hover:text-[#D4AF37] transition-colors duration-200"
              >
                <Phone size={18} />
                <span className="text-sm font-medium">+1 (234) 567-890</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
