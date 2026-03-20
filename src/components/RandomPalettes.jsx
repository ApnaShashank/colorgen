import { useState, useEffect } from 'react';
import palettes from '../data/palettes';
import PaletteCard from './PaletteCard';

function RandomPalettes() {
  const [randomPalettes, setRandomPalettes] = useState([]);

  // Function to generate random palettes
  const generateRandomPalettes = () => {
    // Shuffle the palettes array and take the first 12
    const shuffled = [...palettes].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 12);
    setRandomPalettes(selected);
  };

  // Initialize with random palettes on component mount
  useEffect(() => {
    generateRandomPalettes();
  }, []);

  const handleRefresh = () => {
    generateRandomPalettes();
  };

  // Listen for storage events to regenerate when random button is clicked elsewhere
  useEffect(() => {
    const handleStorageChange = () => {
      if (localStorage.getItem('randomView')) {
        generateRandomPalettes();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <section className="random-palettes-section p-6 lg:p-8 w-full">
      <div className="flex justify-between items-end mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div>
          <h1 className="text-3xl font-bold text-soft-black mb-2">Random Palettes</h1>
          <p className="text-gray-500 text-sm">Click refresh to discover new random palettes</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2 bg-soft-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all active:scale-95"
        >
          <i className="ph ph-arrows-clockwise text-sm"></i>
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8" id="random-palettes-grid">
        {randomPalettes.map((palette, index) => (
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

export default RandomPalettes;