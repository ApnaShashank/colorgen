import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import palettes from '../data/palettes';
import PaletteCard from './PaletteCard';

function SearchResults() {
  const [searchResults, setSearchResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    // Get search term from localStorage
    const storedSearchTerm = localStorage.getItem('searchTerm');
    if (storedSearchTerm) {
      setSearchTerm(storedSearchTerm);
      performSearch(storedSearchTerm);
    } else {
      // If no search term, redirect to home
      navigate('/');
    }

    // Listen for search updates
    const handleSearchUpdate = () => {
      const newSearchTerm = localStorage.getItem('searchTerm');
      if (newSearchTerm) {
        setSearchTerm(newSearchTerm);
        performSearch(newSearchTerm);
      } else {
        // If search term was cleared, redirect to home
        navigate('/');
      }
    };

    window.addEventListener('search-updated', handleSearchUpdate);
    return () => window.removeEventListener('search-updated', handleSearchUpdate);
  }, [navigate]);

  const performSearch = (term) => {
    if (!term) {
      setSearchResults([]);
      return;
    }

    const results = palettes.filter(palette => {
      // Search in palette name
      if (palette.name.toLowerCase().includes(term)) {
        return true;
      }
      
      // Search in color hex values
      for (let color of palette.colors) {
        if (color.toLowerCase().includes(term)) {
          return true;
        }
      }
      
      return false;
    });

    setSearchResults(results);
  };

  return (
    <section className="search-results-section p-6 lg:p-8 w-full">
      <div className="flex justify-between items-end mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div>
          <h1 className="text-3xl font-bold text-soft-black mb-2">Search Results</h1>
          <p className="text-gray-500 text-sm">Found {searchResults.length} palettes for "{searchTerm}"</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          {searchResults.length} results
        </div>
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8" id="search-results-grid">
          {searchResults.map((palette, index) => (
            <PaletteCard
              key={index}
              palette={palette}
              index={index}
              animationDelay={0.4 + index * 0.1}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <i className="ph ph-magnifying-glass text-4xl text-gray-400"></i>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No results found</h3>
          <p className="text-gray-500 max-w-md mb-6">
            We couldn't find any palettes matching "{searchTerm}". Try different keywords or browse our collection.
          </p>
          <a 
            href="/" 
            className="px-6 py-3 bg-soft-black text-white rounded-full hover:bg-gray-800 transition-colors font-medium"
          >
            Browse All Palettes
          </a>
        </div>
      )}
    </section>
  );
}

export default SearchResults;