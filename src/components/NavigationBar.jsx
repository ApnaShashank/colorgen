import { Link, useLocation } from 'react-router-dom';

function NavigationBar({ activeVibe, onVibeChange }) {
  const location = useLocation();

  const discoveryItems = [
    { path: '/new', icon: 'ph-fill ph-sparkle', label: 'Fresh', isActive: location.pathname === '/new' || location.pathname === '/' },
    { path: '/popular', icon: 'ph-fill ph-fire', label: 'Trending', isActive: location.pathname === '/popular' },
    { path: '/random', icon: 'ph-fill ph-shuffle', label: 'Randomize', isActive: location.pathname === '/random' },
    { path: '/favorites', icon: 'ph-fill ph-heart', label: 'Collection', isActive: location.pathname === '/favorites' }
  ];

  const styleItems = [
    { name: 'Pure Pastel', filter: 'Pastel', color: 'bg-indigo-400', dot: 'bg-indigo-600', active: 'bg-indigo-100 text-indigo-700 border-indigo-200', hover: 'hover:text-indigo-600 hover:bg-indigo-50' },
    { name: 'Neo Modern', filter: 'Modern', color: 'bg-blue-400', dot: 'bg-blue-600', active: 'bg-blue-100 text-blue-700 border-blue-200', hover: 'hover:text-blue-600 hover:bg-blue-50' },
    { name: 'Vibe Vintage', filter: 'Vintage', color: 'bg-amber-400', dot: 'bg-amber-700', active: 'bg-amber-100 text-amber-700 border-amber-200', hover: 'hover:text-amber-700 hover:bg-amber-50' },
    { name: 'Ultra Bold', filter: 'Bold', color: 'bg-rose-400', dot: 'bg-rose-600', active: 'bg-rose-100 text-rose-700 border-rose-200', hover: 'hover:text-rose-600 hover:bg-rose-50' },
    { name: 'Soft Peach', filter: 'Peach', color: 'bg-pink-400', dot: 'bg-pink-500', active: 'bg-pink-100 text-pink-700 border-pink-200', hover: 'hover:text-pink-600 hover:bg-pink-50' },
    { name: 'Onyx Dark', filter: 'Dark', color: 'bg-slate-400', dot: 'bg-slate-900', active: 'bg-slate-200 text-slate-800 border-slate-300', hover: 'hover:text-slate-900 hover:bg-slate-100' },
    { name: 'Forest Neon', filter: 'Neon', color: 'bg-emerald-400', dot: 'bg-emerald-600', active: 'bg-emerald-100 text-emerald-700 border-emerald-200', hover: 'hover:text-emerald-600 hover:bg-emerald-50' }
  ];

  const handleVibeClick = (vibeName) => {
    if (onVibeChange) {
      onVibeChange(activeVibe === vibeName ? 'All' : vibeName);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl border-b border-slate-200/60 sticky top-20 z-40 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 overflow-x-auto no-scrollbar">
          
          {/* Main Navigation Tabs */}
          <div className="flex items-center gap-2 p-1.5 bg-slate-100/70 rounded-2xl w-fit shrink-0">
            {discoveryItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 group ${
                  item.isActive 
                    ? 'bg-white text-slate-900 shadow-xl shadow-slate-200/50' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <i className={`${item.icon} text-lg transition-transform group-hover:scale-110 ${item.isActive ? 'text-indigo-600' : ''}`}></i>
                <span className="whitespace-nowrap">{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:block w-px h-10 bg-slate-200/70 mx-2"></div>

          {/* Genuine Vibe Filtering */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar flex-1 lg:max-w-3xl">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[.2em] px-2 whitespace-nowrap">Filter Vibes</h3>
            <div className="flex items-center gap-2 flex-nowrap">
              <button
                onClick={() => handleVibeClick('All')}
                className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  activeVibe === 'All' ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'text-slate-500 hover:bg-slate-100 border-transparent'
                }`}
              >
                All
              </button>
              {styleItems.map((style) => (
                <button
                  key={style.name}
                  onClick={() => handleVibeClick(style.filter)}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    activeVibe === style.filter 
                      ? style.active + ' shadow-indigo-100 shadow-lg' 
                      : 'border-transparent ' + style.hover
                  } whitespace-nowrap group`}
                >
                  <div className={`w-3.5 h-3.5 rounded-full ${style.color} border-2 border-white shadow-sm flex items-center justify-center overflow-hidden transition-transform group-hover:scale-125`}>
                     <div className={`w-1.5 h-1.5 rounded-full ${style.dot} ${activeVibe === style.filter ? 'scale-100 opacity-100' : 'scale-0 opacity-0 group-hover:opacity-100 transition-opacity'}`}></div>
                  </div>
                  {style.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavigationBar;