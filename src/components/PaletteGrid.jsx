import { useState, useEffect, useMemo } from 'react';
import palettesData from '../data/palettes';
import PaletteCard from './PaletteCard';

function PaletteGrid({ searchQuery = '', activeVibe = 'All', type = 'new' }) {
  const [visibleCount, setVisibleCount] = useState(24);
  
  // High-performance filtering and sorting logic
  const filteredPalettes = useMemo(() => {
    let result = [...palettesData];

    // 1. Filter by Search Query (Name or Colors)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.colors.some(c => c.toLowerCase().includes(query))
      );
    }

    // 2. Filter by Vibe (Keyword in name since we use data with no style property)
    if (activeVibe !== 'All') {
      const vibe = activeVibe.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(vibe));
    }

    // 3. Apply sorting based on "Type"
    if (type === 'popular') {
      // Sort by likes (e.g., "1.2k" -> 1200)
      result.sort((a, b) => {
        const parseLikes = (l) => parseFloat(l.replace('k', '')) * (l.includes('k') ? 1000 : 1);
        return parseLikes(b.likes) - parseLikes(a.likes);
      });
    } else if (type === 'random') {
      // Fisher-Yates shuffle logic for truly random production feel
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
    } else if (type === 'new') {
      // Default: Sort by date (assuming time is ISO string or description)
      result.sort((a, b) => new Date(b.time) - new Date(a.time));
    }

    return result;
  }, [searchQuery, activeVibe, type]);

  // Reset pagination when filter changes
  useEffect(() => {
    setVisibleCount(24);
  }, [searchQuery, activeVibe, type]);

  const displayedPalettes = filteredPalettes.slice(0, visibleCount);

  return (
    <main className="flex-1 p-6 lg:p-8 w-full max-w-[1700px] mx-auto min-h-[80vh]">
      {/* Header Info Section */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 animate-fade-in-up">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight capitalize">
            {type === 'new' ? 'Latest Discoveries' : type} Palettes
          </h1>
          <p className="text-slate-500 font-bold text-base">
            Showing {filteredPalettes.length} {activeVibe !== 'All' ? activeVibe : 'curated'} color combinations
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 text-xs font-black text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            PRO VERIFIED
          </div>
          <div className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-slate-200">
            {filteredPalettes.length} TOTAL
          </div>
        </div>
      </div>

      {/* The Actual Grid */}
      {displayedPalettes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8" id="palette-grid">
          {displayedPalettes.map((palette, index) => (
            <PaletteCard
              key={palette.name + index}
              palette={palette}
              index={index}
              animationDelay={0.1 + (index % 12) * 0.05}
            />
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in-up">
           <div className="w-24 h-24 bg-slate-100 rounded-3xl flex items-center justify-center">
              <i className="ph-bold ph-magnifying-glass text-4xl text-slate-300"></i>
           </div>
           <div>
              <h2 className="text-2xl font-black text-slate-800">No palettes found</h2>
              <p className="text-slate-500 font-bold mt-1">Try searching for something else like "Blue" or "Pastel"</p>
           </div>
           <button 
             onClick={() => window.location.reload()}
             className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm hover:scale-105 transition-all"
           >
             Clear all filters
           </button>
        </div>
      )}

      {/* Production Level Load More */}
      {visibleCount < filteredPalettes.length && (
        <div className="mt-20 flex justify-center pb-20">
          <button 
            onClick={() => setVisibleCount(v => v + 24)}
            className="group flex items-center gap-4 px-10 py-4 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-100 font-black text-sm hover:border-indigo-400 hover:shadow-indigo-100 transition-all active:scale-95 transition-all"
          >
            <i className="ph-bold ph-plus text-lg text-indigo-600 group-hover:rotate-180 transition-transform duration-500"></i>
            Load More Designs
          </button>
        </div>
      )}
    </main>
  );
}

export default PaletteGrid;
