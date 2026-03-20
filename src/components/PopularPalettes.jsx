import { useState, useEffect } from 'react';
import palettes from '../data/palettes';
import PaletteCard from './PaletteCard';

function PopularPalettes() {
  const [popularPalettes, setPopularPalettes] = useState([]);

  useEffect(() => {
    // Sort palettes by likes - converting likes to numbers for accurate sorting
    const sortedPalettes = [...palettes].sort((a, b) => {
      // Convert likes string to number (handles 'k' notation)
      const likesA = parseFloat(a.likes.replace(/[k]/g, '')) * (a.likes.includes('k') ? 1000 : 1);
      const likesB = parseFloat(b.likes.replace(/[k]/g, '')) * (b.likes.includes('k') ? 1000 : 1);
      return likesB - likesA; // Descending order (highest first)
    });
    
    // Take the top 12 most popular palettes
    const topPalettes = sortedPalettes.slice(0, 12);
    setPopularPalettes(topPalettes);
  }, []);

  return (
    <section className="popular-palettes-section p-6 lg:p-8 w-full">
      <div className="flex justify-between items-end mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div>
          <h1 className="text-3xl font-bold text-soft-black mb-2">Most Popular</h1>
          <p className="text-gray-500 text-sm">Top-rated palettes based on community likes</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Top 12 palettes
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8" id="popular-palettes-grid">
        {popularPalettes.map((palette, index) => (
          <PaletteCard
            key={index}
            palette={palette}
            index={palettes.findIndex(p => p.name === palette.name)}
            animationDelay={0.4 + index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}

export default PopularPalettes;