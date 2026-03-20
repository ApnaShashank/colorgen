import { useState, useEffect } from 'react';
import palettes from '../data/palettes';
import PaletteCard from './PaletteCard';

function NewPalettes() {
  const [newPalettes, setNewPalettes] = useState([]);

  useEffect(() => {
    // Take the last 12 palettes from the array (assuming newer palettes are added at the end)
    // In a real application, you'd want to sort by actual date added, but for now we'll take the last entries
    const latestPalettes = [...palettes].slice(-12);
    setNewPalettes(latestPalettes);
  }, []);

  return (
    <section className="new-palettes-section p-6 lg:p-8 w-full">
      <div className="flex justify-between items-end mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div>
          <h1 className="text-3xl font-bold text-soft-black mb-2">New Palettes</h1>
          <p className="text-gray-500 text-sm">Recently added color combinations</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Latest palettes
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8" id="new-palettes-grid">
        {newPalettes.map((palette, index) => (
          <PaletteCard
            key={index}
            palette={palette}
            index={palettes.length - 12 + index} // Calculate the actual index in the original array
            animationDelay={0.4 + index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}

export default NewPalettes;