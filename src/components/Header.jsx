import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header({ onSearch }) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const handleSearchSubmit = (searchTerm) => {
    if (onSearch) {
      onSearch(searchTerm);
      navigate('/search');
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit(searchValue);
    }
  };

  // Immediate filtering as user types
  useEffect(() => {
    if (onSearch) {
      onSearch(searchValue);
    }
  }, [searchValue, onSearch]);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 rounded-xl blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-xl flex items-center justify-center transform group-hover:rotate-[15deg] transition-transform duration-500">
                <i className="ph-fill ph-palette text-white text-2xl"></i>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tighter text-slate-900 leading-none">Color<span className="text-indigo-600">gen</span></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">The Ultimate Color Hub</span>
            </div>
          </Link>
        </div>

        {/* Center: Functional Search Bar */}
        <div className="flex-1 max-w-2xl relative group px-4 sm:px-0">
          <div className="absolute inset-y-0 left-4 sm:left-4 pl-0 flex items-center pointer-events-none">
            <i className="ph-bold ph-magnifying-glass text-slate-400 group-focus-within:text-indigo-600 transition-colors"></i>
          </div>
          <input
            type="text"
            placeholder="Search palettes, hex codes, names..."
            className="w-full py-3 pl-12 pr-12 bg-slate-100/70 border border-transparent rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all shadow-inner"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyPress}
          />
        </div>

        {/* Right: NewVEBSite Powered By */}
        <div className="hidden lg:flex items-center gap-5">
          <a 
            href="https://newvebsite.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group flex flex-col items-end leading-none text-right transition-all hover:scale-105"
          >
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-indigo-600 transition-colors mb-1">
              Powered by
            </span>
            <span className="text-lg font-extrabold tracking-tighter text-slate-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
              NewVEBSite
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;