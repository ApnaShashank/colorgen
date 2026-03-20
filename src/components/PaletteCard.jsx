import { useState, useEffect, useMemo } from 'react';

function ColorBlock({ color, isDarkText }) {
  const [copied, setCopied] = useState(false);
  const textColorClass = isDarkText ? 'text-slate-800' : 'text-white';

  const handleCopy = () => {
    navigator.clipboard.writeText(color).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div
      className="color-block flex-1 flex items-center justify-center relative cursor-pointer group/block overflow-hidden"
      style={{ backgroundColor: color }}
      title={`Copy ${color}`}
      onClick={handleCopy}
    >
      <div className={`hex-overlay absolute font-black text-[10px] tracking-[0.2em] uppercase ${textColorClass} bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-xl opacity-0 translate-y-4 group-hover/block:opacity-100 group-hover/block:translate-y-0 transition-all duration-300`}>
        {copied ? 'COPIED!' : color}
      </div>
    </div>
  );
}

function PaletteCard({ palette, animationDelay }) {
  const paletteId = palette.name;
  const [isLiked, setIsLiked] = useState(false);
  
  const initialLikes = useMemo(() => {
    const l = palette.likes || "0";
    return parseFloat(l.replace('k', '')) * (l.includes('k') ? 1000 : 1);
  }, [palette.likes]);

  const [likeCount, setLikeCount] = useState(initialLikes);
  
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('colorgen_favorites') || '[]');
    setIsLiked(favorites.includes(paletteId));
  }, [paletteId]);

  const toggleLike = (e) => {
    e.stopPropagation();
    const favorites = JSON.parse(localStorage.getItem('colorgen_favorites') || '[]');
    let newFavorites;
    
    if (isLiked) {
      newFavorites = favorites.filter(id => id !== paletteId);
      setLikeCount(prev => prev - 1);
    } else {
      newFavorites = [...favorites, paletteId];
      setLikeCount(prev => prev + 1);
    }
    
    setIsLiked(!isLiked);
    localStorage.setItem('colorgen_favorites', JSON.stringify(newFavorites));
    window.dispatchEvent(new Event('favorites-updated'));
  };

  const formatLikes = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  return (
    <div
      className="palette-card group bg-white rounded-[2rem] p-4 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10 border border-slate-100 transition-all duration-500 animate-fade-in-up"
      style={{ animationDelay }}
    >
      <div className="h-56 sm:h-64 rounded-[1.5rem] overflow-hidden flex flex-col mb-5 border border-slate-50 relative shadow-inner">
        {palette.colors.map((color, i) => (
          <ColorBlock
            key={color + i}
            color={color}
            isDarkText={palette.darkText[i]}
          />
        ))}
      </div>
      
      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col">
          <h3 className="font-black text-slate-800 text-sm tracking-tight truncate max-w-[120px]">
            {palette.name}
          </h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {palette.time.includes('-') ? new Date(palette.time).toLocaleDateString() : palette.time}
          </span>
        </div>

        <button 
          onClick={toggleLike}
          className={`group/like flex items-center gap-2 px-4 py-2 rounded-2xl transition-all ${
            isLiked ? 'bg-pink-50 text-pink-600 font-black' : 'bg-slate-50 text-slate-400 hover:bg-pink-50 hover:text-pink-600 font-black'
          }`}
        >
          <i className={`ph-fill ph-heart text-lg transition-transform group-hover/like:scale-125 ${isLiked ? 'text-pink-600' : ''}`}></i>
          <span className="text-xs tracking-tighter">{formatLikes(likeCount)}</span>
        </button>
      </div>
    </div>
  );
}

export default PaletteCard;
