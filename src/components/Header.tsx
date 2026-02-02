import { useState } from 'react';
import { Menu, X, ShoppingBag, Search, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAdmin } = useAuth();

  const navLinks = [
    { name: 'Shop', href: '/shop', isRoute: true },
    { name: 'New Arrivals', href: '#new-arrivals', isRoute: false },
    { name: 'About Us', href: '#story', isRoute: false },
    { name: 'Collections', href: '#collections', isRoute: false },
    { name: 'Cotton', href: '/shop?fabric=Cotton', isRoute: true },
    { name: 'Silk', href: '/shop?fabric=Silk', isRoute: true },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2.5 text-center">
        <p className="font-body text-xs tracking-widest uppercase">
          Free Shipping on orders above ₹2000/- | Pan India Delivery
        </p>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop Navigation - Left */}
            <nav className="hidden lg:flex items-center gap-6 flex-1">
              {navLinks.slice(0, 3).map((link) => (
                link.isRoute ? (
                  <Link key={link.name} to={link.href} className="nav-link">
                    {link.name}
                  </Link>
                ) : (
                  <a key={link.name} href={link.href} className="nav-link">
                    {link.name}
                  </a>
                )
              ))}
            </nav>

            {/* Logo - Center */}
            <Link to="/" className="flex flex-col items-center">
              <span className="font-heading text-3xl md:text-4xl font-semibold tracking-wide text-primary">
                RUDRA
              </span>
              <span className="font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground -mt-1">
                Textile
              </span>
            </Link>

            {/* Desktop Navigation - Right */}
            <nav className="hidden lg:flex items-center gap-6 flex-1 justify-end">
              {navLinks.slice(3).map((link) => (
                link.isRoute ? (
                  <Link key={link.name} to={link.href} className="nav-link">
                    {link.name}
                  </Link>
                ) : (
                  <a key={link.name} href={link.href} className="nav-link">
                    {link.name}
                  </a>
                )
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-foreground hover:text-primary transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              {user ? (
                isAdmin ? (
                  <Link to="/admin" className="p-2 text-foreground hover:text-primary transition-colors" aria-label="Admin">
                    <User size={20} />
                  </Link>
                ) : (
                  <button className="p-2 text-foreground hover:text-primary transition-colors" aria-label="Account">
                    <User size={20} />
                  </button>
                )
              ) : (
                <Link to="/auth" className="hidden sm:block p-2 text-foreground hover:text-primary transition-colors" aria-label="Login">
                  <User size={20} />
                </Link>
              )}
              <button className="p-2 text-foreground hover:text-primary transition-colors relative" aria-label="Cart">
                <ShoppingBag size={20} />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-medium">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border animate-fade-in">
            <nav className="container-custom py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors py-2"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors py-2"
                  >
                    {link.name}
                  </a>
                )
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="font-body text-sm tracking-widest uppercase text-primary hover:text-primary/80 transition-colors py-2"
                >
                  Admin Panel
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
