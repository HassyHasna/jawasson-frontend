import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assests/logo.jpeg'; // adjust path if needed

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#ceo', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact Us' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // In-page navigation
    if (href.startsWith('#')) {
      e.preventDefault();
      if (href === '#ceo') {
        // Reveal CEO and let component handle precise smooth scroll after render
        window.dispatchEvent(new CustomEvent('show-ceo'));
        window.history.replaceState(null, '', '#ceo');
      } else {
        // Clear any existing hash so URL stays clean
        const cleanUrl = `${window.location.pathname}${window.location.search}`;
        if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== cleanUrl) {
          window.history.replaceState(null, '', cleanUrl);
        }
        // Tell CEO component to hide when navigating elsewhere
        window.dispatchEvent(new CustomEvent('hide-ceo'));
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = 48;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm border-b border-gray-100">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex justify-between items-center h-12"> {/* Reduced height */}
          <div className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Jawässön Group Logo"
              className="w-10 h-10 rounded object-cover"
            />
            <div className="flex flex-col items-start leading-tight">
              <h1 className="text-lg font-bold text-gray-900">JAWÃSSON GROUP</h1>
              <p className="text-[11px] text-black font-semibold">Quality Makes Trust & Loyalty</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-base font-semibold uppercase text-gray-700 hover:text-blue-600 hover:underline transition-colors ${window.location.hash === link.href ? 'text-blue-600 underline' : ''
                  } ${index < navLinks.length - 1 ? 'border-r border-gray-200 pr-6' : ''}`}
                aria-current={window.location.hash === link.href ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-gray-700 hover:text-blue-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white shadow-lg border-t border-gray-100">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-base font-semibold uppercase text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors p-4 ${window.location.hash === link.href ? 'text-blue-600 bg-gray-50' : ''
                    }`}
                  aria-current={window.location.hash === link.href ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
