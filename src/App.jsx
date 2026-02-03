import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Components 
// import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text-main flex flex-col">
        {/*  Navbar  */}
        <Navbar />

        {/* (Routing) */}
        <main className="flex-grow">
          <Routes>
            {/* <Route path="/" element={<Home />} /> */}
            {/* example: <Route path="/products" element={<ProductsPage />} /> */}
          </Routes>
        </main>

        {/*  Footer  */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;