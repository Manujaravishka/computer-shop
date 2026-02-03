import React, { useState } from 'react';
import { 
  Search, ShoppingCart, User, Menu, X, 
  ChevronDown, Monitor, Cpu, Laptop, Smartphone, 
  Hammer, Briefcase, BookOpen, ChevronRight 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const categories = {
    Products: [
      "Processors", "Thermal Paste", "Motherboards", "Coolers", 
      "Memory", "SSD", "Storage", "Graphics Cards", "Power Supply", "Pc Cases"
    ],
    Accessories: [
      "UPS", "Monitors", "Chairs", "Tables", "Headsets", "Keyboards", 
      "Mouse", "Mouse Pad", "Speakers", "Cables", "Consoles", "Software", 
      "Power Banks", "Adapters", "Expansion Cards", "Printers", "Streaming", "Apple"
    ]
  };

  const toggleMobileDropdown = (key) => {
    setMobileDropdown(mobileDropdown === key ? null : key);
  };

  return (
    <nav className="sticky top-0 z-50 bg-section/95 backdrop-blur-md border-b border-border shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- Brand Logo --- */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer">
            <div className="bg-primary p-2 rounded-xl mr-2.5 shadow-[0_0_20px_rgba(234,179,8,0.2)] group-hover:rotate-[10deg] transition-all duration-300">
              <Cpu className="w-6 h-6 text-background" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-black text-text-main tracking-tighter uppercase">
              PC<span className="text-primary">CRAFT</span>
            </span>
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden xl:flex items-center space-x-1">
            {Object.keys(categories).map((cat) => (
              <div 
                key={cat}
                className="relative group px-3 py-2"
                onMouseEnter={() => setActiveDropdown(cat)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center text-sm font-bold text-text-secondary hover:text-primary transition-all">
                  {cat}
                  <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${activeDropdown === cat ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Mega Dropdown Card */}
                <div className={`absolute top-full left-0 w-72 bg-card border border-border rounded-2xl shadow-2xl p-4 grid grid-cols-1 gap-1 transition-all duration-300 origin-top ${activeDropdown === cat ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="absolute -top-2 left-6 w-4 h-4 bg-card border-l border-t border-border rotate-45"></div>
                  {categories[cat].map(item => (
                    <a key={item} href="#" className="flex items-center justify-between text-sm text-text-muted hover:text-primary hover:bg-white/5 px-3 py-2 rounded-lg transition-all group/item">
                      {item}
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0 transition-all" />
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {/* Other Links */}
            {[
              { name: "Laptops", icon: <Laptop className="w-4 h-4 mr-1"/> },
              { name: "Mobiles", icon: <Smartphone className="w-4 h-4 mr-1"/> },
              { name: "Build My PC", icon: <Hammer className="w-4 h-4 mr-1"/> }
            ].map((link) => (
              <a key={link.name} href="#" className="flex items-center px-3 py-2 text-sm font-bold text-text-secondary hover:text-primary transition-colors whitespace-nowrap">
                {link.name}
              </a>
            ))}
          </div>

          {/* --- Right Actions --- */}
          <div className="flex items-center space-x-3">
            {/* Professional Search */}
            <div className="hidden md:flex relative group">
              <input 
                type="text" 
                placeholder="Search hardware..." 
                className="bg-background border border-border rounded-full py-2 pl-10 pr-4 text-xs text-text-main focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-44 lg:w-60"
              />
              <Search className="absolute left-3.5 top-2.5 text-text-muted group-focus-within:text-primary w-4 h-4 transition-colors" />
            </div>

            {/* Cart & Profile */}
            <div className="flex items-center border-l border-border ml-2 pl-2 space-x-1">
              <button className="p-2.5 text-text-secondary hover:text-primary relative hover:bg-white/5 rounded-full transition-all group">
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="absolute top-1.5 right-1.5 bg-primary text-background text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">0</span>
              </button>
              
              <button className="hidden sm:flex p-2.5 text-text-secondary hover:text-primary hover:bg-white/5 rounded-full transition-all">
                <User className="w-5 h-5" />
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="xl:hidden p-2.5 text-primary hover:bg-primary/10 rounded-xl transition-all"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Mobile Sidebar Menu --- */}
      <div className={`xl:hidden fixed inset-x-0 top-20 bg-section border-t border-border transition-all duration-500 ease-in-out ${isOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-5 opacity-0 invisible'}`}>
        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-80px)]">
           
           {/* Mobile Search */}
           <div className="relative md:hidden">
              <input type="text" className="w-full bg-card border border-border p-3 rounded-xl text-sm text-text-main focus:border-primary outline-none" placeholder="Search products..." />
              <Search className="absolute right-4 top-3.5 text-text-muted w-4 h-4" />
           </div>

           {/* Mobile Links with Dropdowns */}
           <div className="space-y-2">
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-70">Main Menu</p>
              
              {/* Dropdown Items for Mobile */}
              {Object.keys(categories).map((cat) => (
                <div key={cat} className="border-b border-white/5">
                  <button 
                    onClick={() => toggleMobileDropdown(cat)}
                    className="flex items-center justify-between w-full py-3 text-text-main font-semibold"
                  >
                    {cat}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdown === cat ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`grid transition-all duration-300 ease-in-out ${mobileDropdown === cat ? 'grid-rows-[1fr] opacity-100 py-2' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden grid grid-cols-2 gap-2">
                      {categories[cat].map(item => (
                        <a key={item} href="#" className="text-xs text-text-muted bg-card p-2 rounded-md">{item}</a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {["Laptops", "Mobiles", "Pre Owned", "Build My PC", "Careers"].map(item => (
                <a key={item} href="#" className="block py-3 text-text-main font-semibold border-b border-white/5">{item}</a>
              ))}
           </div>

           {/* User Action Mobile */}
           <div className="pt-4 flex gap-4">
              <button className="flex-1 bg-primary text-background py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm">
                <User className="w-4 h-4" /> My Account
              </button>
           </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;