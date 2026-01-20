import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-background/10">
        <div className="container-custom py-12">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-heading text-2xl mb-3">Join Our Newsletter</h3>
            <p className="font-body text-background/70 text-sm mb-6">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-transparent border border-background/20 text-background placeholder:text-background/50 font-body text-sm focus:outline-none focus:border-primary"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground font-body text-xs font-medium tracking-widest uppercase hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <h2 className="font-heading text-2xl text-primary">RUDRA</h2>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-background/60">Textile</span>
            </Link>
            <p className="font-body text-background/70 text-sm leading-relaxed mb-6">
              Celebrating India&apos;s textile heritage through authentic 
              handcrafted fabrics from Bihar.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Shop All', 'Cotton Collection', 'Silk Collection', 'New Arrivals', 'Sale'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-body text-sm text-background/70 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase mb-6">Information</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Artisans', 'Shipping Policy', 'Returns & Exchange', 'FAQs'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-body text-sm text-background/70 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-background/70">
                  Bhagalpur, Bihar 812001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href="tel:+919876543210" className="font-body text-sm text-background/70 hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <a href="mailto:hello@rudratextile.com" className="font-body text-sm text-background/70 hover:text-primary transition-colors">
                  hello@rudratextile.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-background/50">
              © 2025 RudraTextile. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service'].map((link) => (
                <a key={link} href="#" className="font-body text-xs text-background/50 hover:text-primary transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
