import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { cn } from '../../utils/cn';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  const navLinks = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'Products',
    path: '/products'
  },
  {
    name: 'Trade In',
    path: '/trade-in'
  },
  {
    name: 'Repairs',
    path: '/repairs'
  },
  {
    name: 'About',
    path: '/about'
  },
  {
    name: 'Contact',
    path: '/contact'
  }];

  const isTransparent = isHome && !isScrolled && !isMobileMenuOpen;
  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isTransparent ?
        'bg-transparent py-6' :
        'bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm'
      )}>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className={cn(
              'text-2xl font-bold tracking-tight transition-colors',
              isTransparent ? 'text-white' : 'text-apple-darkGray'
            )}>
            
            Shan<span className="text-apple-blue">Mobiles</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-apple-blue',
                isTransparent ?
                'text-white/90 hover:text-white' :
                'text-apple-spaceGray',
                location.pathname === link.path &&
                !isTransparent &&
                'text-apple-darkGray font-semibold'
              )}>
              
                {link.name}
              </Link>
            )}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button
              className={cn(
                'p-2 rounded-full transition-colors',
                isTransparent ?
                'text-white hover:bg-white/10' :
                'text-apple-darkGray hover:bg-gray-100'
              )}>
              
              <Search className="w-5 h-5" />
            </button>
            <button
              className={cn(
                'p-2 rounded-full transition-colors relative',
                isTransparent ?
                'text-white hover:bg-white/10' :
                'text-apple-darkGray hover:bg-gray-100'
              )}>
              
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-apple-blue rounded-full"></span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={cn(
                'md:hidden p-2 rounded-full transition-colors',
                isTransparent ?
                'text-white hover:bg-white/10' :
                'text-apple-darkGray hover:bg-gray-100'
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              
              {isMobileMenuOpen ?
              <X className="w-6 h-6" /> :

              <Menu className="w-6 h-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg py-4 px-4 flex flex-col space-y-4 animate-fade-in">
          {navLinks.map((link) =>
        <Link
          key={link.name}
          to={link.path}
          className={cn(
            'text-lg font-medium py-2 border-b border-gray-100',
            location.pathname === link.path ?
            'text-apple-blue' :
            'text-apple-darkGray'
          )}>
          
              {link.name}
            </Link>
        )}
        </div>
      }
    </header>);

}