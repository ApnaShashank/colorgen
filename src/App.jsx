import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NavigationBar from './components/NavigationBar';
import PaletteGrid from './components/PaletteGrid';
import Favorites from './components/Favorites';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVibe, setActiveVibe] = useState('All');

  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Production Header */}
        <Header onSearch={setSearchQuery} />

        {/* Navigation & Filters */}
        <NavigationBar 
          activeVibe={activeVibe} 
          onVibeChange={setActiveVibe} 
        />

        {/* Main Content */}
        <div className="animate-fade-in-up">
          <Routes>
            <Route path="/" element={<PaletteGrid searchQuery={searchQuery} activeVibe={activeVibe} type="new" />} />
            <Route path="/new" element={<PaletteGrid searchQuery={searchQuery} activeVibe={activeVibe} type="new" />} />
            <Route path="/popular" element={<PaletteGrid searchQuery={searchQuery} activeVibe={activeVibe} type="popular" />} />
            <Route path="/random" element={<PaletteGrid searchQuery={searchQuery} activeVibe={activeVibe} type="random" />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/search" element={<PaletteGrid searchQuery={searchQuery} activeVibe={activeVibe} type="search" />} />
          </Routes>
        </div>
        
        {/* Global Footer */}
        <footer className="py-12 border-t border-slate-100 bg-slate-50 mt-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-slate-400 font-bold text-sm">
              © 2026 Colorgen. All colors are free to use.
            </p>
            <p className="mt-2 text-indigo-600 font-black text-xs uppercase tracking-widest">
              Geniune Production Quality
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
