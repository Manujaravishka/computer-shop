import React from 'react';
import Navbar from './components/Navbar';

function App() {
  // product list examp
  const products = [
    { id: 1, name: "RTX 4090 Gaming PC", price: "$2,499", category: "Desktop", image: "💻" },
    { id: 2, name: "MacBook Pro M3", price: "$1,999", category: "Laptop", image: "💻" },
    { id: 3, name: "Mechanical Keyboard", price: "$129", category: "Accessories", image: "⌨️" },
    { id: 4, name: "Gaming Monitor 4K", price: "$599", category: "Monitors", image: "🖥️" },
  ];

  return (
    <div className="min-h-screen bg-background text-text-main">
      {/* Navigation Bar */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
              UPGRADE YOUR <span className="text-primary">DIGITAL</span> WORLD
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10">
              High-performance components and pre-built gaming rigs designed for the next generation of power users.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-xl shadow-primary/20">
                Shop Components
              </button>
              <button className="px-8 py-4 bg-section hover:bg-btn-secondary text-text-main rounded-xl font-bold border border-white/10 transition-all">
                Build Your PC
              </button>
            </div>
          </div>
          
          {/* Background Decoration  */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)] pointer-events-none"></div>
        </section>

        {/* Featured Products Grid */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold">Featured Hardware</h2>
              <p className="text-text-muted">Handpicked for ultimate performance</p>
            </div>
            <a href="#" className="text-link hover:text-link-hover font-medium underline underline-offset-4">View All</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-section p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-all group">
                <div className="h-40 bg-background rounded-xl mb-4 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                  {product.image}
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">{product.category}</span>
                <h3 className="text-lg font-bold mt-1 group-hover:text-link transition-colors">{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-black text-text-main">{product.price}</span>
                  <button className="p-2 bg-btn-secondary hover:bg-primary text-white rounded-lg transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-white/5 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-text-muted text-sm">
            © 2026 PCCRAFT. All rights reserved. 100% Truthful Tech Reviews & Parts.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;