import React from 'react';
import { 
  Cpu, Mail, Phone, MapPin, Facebook, 
  Instagram, Twitter, Youtube, Send, ChevronRight 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-section border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center group cursor-pointer">
              <div className="bg-primary p-1.5 rounded-lg mr-2.5 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <Cpu className="w-5 h-5 text-background" />
              </div>
              <span className="text-xl font-bold text-text-main tracking-tighter uppercase">
                PC<span className="text-primary">CRAFT</span>
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Sri Lanka's premier destination for high-end computer components and gaming gear. 
              Providing premium quality products and reliable service at the best prices.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-card border border-border text-text-secondary hover:bg-primary hover:text-background transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-text-main font-bold mb-6 flex items-center text-sm uppercase tracking-wider">
              <span className="w-6 h-[2px] bg-primary mr-3"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Build My PC", "Laptops", "Mobiles", "Pre Owned", "Careers", "Blog"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-text-muted hover:text-primary text-sm flex items-center group transition-colors">
                    <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-text-main font-bold mb-6 flex items-center text-sm uppercase tracking-wider">
              <span className="w-6 h-[2px] bg-primary mr-3"></span>
              Customer Support
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 text-text-muted group">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>No. 123, Galle Road, Colombo 03, Sri Lanka.</span>
              </li>
              <li className="flex items-center space-x-3 text-text-muted group">
                <Phone className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-center space-x-3 text-text-muted group">
                <Mail className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span>support@pccraft.lk</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-text-main font-bold mb-6 flex items-center text-sm uppercase tracking-wider">
              <span className="w-6 h-[2px] bg-primary mr-3"></span>
              Newsletter
            </h3>
            <p className="text-text-muted text-sm mb-4 leading-relaxed">
              Subscribe to get notified about the latest deals, discounts, and tech updates.
            </p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-card border border-border rounded-xl py-3 px-4 text-sm text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
              />
              <button className="absolute right-2 top-2 bg-primary hover:bg-primary-hover text-background p-1.5 rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/10">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[11px]">
          <p className="text-text-muted tracking-wide uppercase">
            © {currentYear} <span className="text-primary font-black">PC CRAFT</span>. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-text-muted hover:text-primary transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-text-muted hover:text-primary transition-colors uppercase tracking-widest">Terms of Service</a>
            
            {/* Payment Icons Container */}
            <div className="flex items-center space-x-3 bg-card px-3 py-1.5 rounded-lg border border-border/50 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;