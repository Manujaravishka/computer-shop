import React, { useState } from 'react';
import { 
  Search, ShoppingCart, User, Menu, X, 
  ChevronDown, Monitor, Cpu, Laptop, Smartphone, 
  Hammer, Briefcase, BookOpen, ChevronRight, HardDrive, MousePointer2 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const categories = {
    Products: {
      icon: <Cpu className="w-4 h-4" />,
      items: ["Processors", "Thermal Paste", "Motherboards", "Coolers", "Memory", "SSD", "Storage", "Graphics Cards", "Power Supply", "Pc Cases"]
    },
    Accessories: {
      icon: <MousePointer2 className="w-4 h-4" />,
      items: ["UPS", "Monitors", "Chairs", "Tables", "Headsets", "Keyboards", "Mouse", "Mouse Pad", "Speakers", "Cables", "Consoles", "Software"]
    }
  };

  const toggleMobileDropdown = (key) => {
    setMobileDropdown(mobileDropdown === key ? null : key);
  };

  return (
    <nav className="sticky top-0 z-50 bg-section/80 backdrop-blur-xl border-b border-border shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- Brand Logo --- */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer">
            <div className="bg-primary p-2 rounded-xl mr-2.5 shadow-[0_0_20px_rgba(234,179,8,0.3)] group-hover:rotate-[12deg] transition-all duration-500">
              <Cpu className="w-6 h-6 text-background" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-black text-text-main tracking-tighter uppercase">
              PC<span className="text-primary">CRAFT</span>
            </span>
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden xl:flex items-center space-x-2">
            {Object.keys(categories).map((cat) => (
              <div 
                key={cat}
                className="relative py-6" // Increased padding to prevent losing hover
                onMouseEnter={() => setActiveDropdown(cat)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className={`flex items-center text-sm font-bold transition-all duration-300 ${activeDropdown === cat ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}>
                  {categories[cat].icon}
                  <span className="ml-2">{cat}</span>
                  <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${activeDropdown === cat ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Mega Dropdown Card */}
                <div className={`absolute top-[90%] left-0 w-80 bg-card border border-border rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-5 grid grid-cols-1 gap-1 transition-all duration-300 origin-top ${activeDropdown === cat ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="absolute -top-2 left-8 w-4 h-4 bg-card border-l border-t border-border rotate-45"></div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 opacity-50">Browse Category</p>
                  <div className="grid grid-cols-1">
                    {categories[cat].items.map(item => (
                      <a key={item} href="#" className="flex items-center justify-between text-sm text-text-muted hover:text-primary hover:bg-white/5 px-3 py-2.5 rounded-xl transition-all group/item">
                        {item}
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0 transition-all" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Other Static Links */}
            {[
              { name: "Build My PC", icon: <Hammer className="w-4 h-4 mr-2"/> },
              { name: "Laptops", icon: <Laptop className="w-4 h-4 mr-2"/> }
            ].map((link) => (
              <a key={link.name} href="#" className="flex items-center px-4 py-2 text-sm font-bold text-text-secondary hover:text-primary transition-all rounded-xl hover:bg-white/5 whitespace-nowrap">
                {link.icon}
                {link.name}
              </a>
            ))}
          </div>

          {/* --- Right Actions --- */}
          <div className="flex items-center space-x-4">
            {/* Search Input */}
            <div className="hidden md:flex relative group">
              <input 
                type="text" 
                placeholder="Search components..." 
                className="bg-card/50 border border-border rounded-full py-2.5 pl-11 pr-4 text-xs text-text-main focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-48 lg:w-64 outline-none"
              />
              <Search className="absolute left-4 top-3 text-text-muted group-focus-within:text-primary w-4 h-4 transition-colors" />
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-1 border-l border-border pl-4">
              <button className="p-3 text-text-secondary hover:text-primary relative hover:bg-white/5 rounded-full transition-all group">
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="absolute top-2 right-2 bg-primary text-background text-[10px] font-black h-4 w-4 flex items-center justify-center rounded-full ring-2 ring-section">2</span>
              </button>
              
              <button className="hidden sm:flex p-3 text-text-secondary hover:text-primary hover:bg-white/5 rounded-full transition-all">
                <User className="w-5 h-5" />
              </button>

              {/* Mobile Menu */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="xl:hidden p-3 text-primary hover:bg-primary/10 rounded-xl transition-all active:scale-90"
              >
                {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Mobile Sidebar Menu --- */}
      <div className={`xl:hidden fixed inset-x-0 top-20 bg-section/95 backdrop-blur-xl border-t border-border transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-full opacity-0 invisible'}`}>
        <div className="p-6 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
           
           <div className="space-y-4">
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Explore PCCRAFT</p>
              
              {Object.keys(categories).map((cat) => (
                <div key={cat} className="bg-card/50 rounded-2xl border border-border overflow-hidden">
                  <button 
                    onClick={() => toggleMobileDropdown(cat)}
                    className="flex items-center justify-between w-full p-4 text-text-main font-bold"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">{categories[cat].icon}</div>
                      {cat}
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${mobileDropdown === cat ? 'rotate-180 text-primary' : ''}`} />
                  </button>
                  <div className={`grid transition-all duration-500 ${mobileDropdown === cat ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden px-4 pb-4 grid grid-cols-2 gap-2">
                      {categories[cat].items.map(item => (
                        <a key={item} href="#" className="text-[11px] text-text-muted bg-background/50 border border-border/50 p-2.5 rounded-xl hover:text-primary transition-colors">{item}</a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
           </div>

           <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <button className="bg-card border border-border text-text-main py-4 rounded-2xl font-bold text-xs flex flex-col items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Profile
              </button>
              <button className="bg-primary text-background py-4 rounded-2xl font-bold text-xs flex flex-col items-center gap-2 shadow-lg shadow-primary/20">
                <ShoppingCart className="w-5 h-5" /> Checkout
              </button>
           </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;