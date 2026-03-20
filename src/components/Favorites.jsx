import { useState, useEffect } from 'react';
import palettesData from '../data/palettes';
import PaletteCard from './PaletteCard';

function Favorites() {
  const [favoritePalettes, setFavoritePalettes] = useState([]);

  const loadFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem('colorgen_favorites') || '[]');
    const filtered = palettesData.filter(p => favorites.includes(p.name));
    setFavoritePalettes(filtered);
  };

  useEffect(() => {
    loadFavorites();
    // Listen for updates from other components
    window.addEventListener('favorites-updated', loadFavorites);
    return () => window.removeEventListener('favorites-updated', loadFavorites);
  }, []);

  return (
    <main className="flex-1 p-6 lg:p-8 w-full max-w-[1700px] mx-auto min-h-[80vh]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 animate-fade-in-up">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">My Collection</h1>
          <p className="text-slate-500 font-bold text-base">
            Your personally curated library of {favoritePalettes.length} color palettes
          </p>
        </div>
      </div>

      {favoritePalettes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
          {favoritePalettes.map((palette, index) => (
            <PaletteCard
              key={palette.name}
              palette={palette}
              index={index}
              animationDelay={0.1 + index * 0.05}
            />
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in-up">
           <div className="w-24 h-24 bg-pink-50 rounded-3xl flex items-center justify-center">
              <i className="ph-fill ph-heart text-4xl text-pink-300"></i>
           </div>
           <div>
              <h2 className="text-2xl font-black text-slate-800">Your collection is empty</h2>
              <p className="text-slate-500 font-bold mt-1">Hearts aren't just for show! Click the heart on any palette to save it here.</p>
           </div>
           <a 
             href="/"
             className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm hover:scale-105 transition-all"
           >
             Explore Palettes
           </a>
        </div>
      )}
    </main>
  );
}

export default Favorites;