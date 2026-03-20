function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Sidebar Overlay */}
      <div
        id="mobile-overlay"
        className={`fixed inset-0 bg-gray-900/20 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-gray-100 transform transition-transform duration-300 ease-in-out h-[calc(100vh-5rem)] overflow-y-auto flex-shrink-0
          lg:translate-x-0 lg:static lg:bg-transparent lg:border-none lg:backdrop-blur-none lg:sticky lg:top-20
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-6">
          {/* Mobile close button */}
          <div className="flex justify-end lg:hidden mb-4">
            <button
              id="close-sidebar"
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
              onClick={onClose}
            >
              <i className="ph ph-x text-xl"></i>
            </button>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">Discover</h3>
            <nav className="space-y-1">
              <a href="#" className="nav-item flex items-center justify-between px-3 py-2.5 rounded-lg bg-gray-100/50 text-soft-black font-medium transition-colors">
                <div className="flex items-center gap-3">
                  <i className="ph ph-sparkle text-lg"></i> New
                </div>
                <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-bold">12</span>
              </a>
              <a href="#" className="nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100/50 hover:text-soft-black font-medium transition-colors">
                <i className="ph ph-fire text-lg"></i> Popular
              </a>
              <a href="#" className="nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100/50 hover:text-soft-black font-medium transition-colors">
                <i className="ph ph-shuffle text-lg"></i> Random
              </a>
              <a href="#" className="nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100/50 hover:text-soft-black font-medium transition-colors">
                <i className="ph ph-folder text-lg"></i> Collection
              </a>
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">Styles</h3>
            <nav className="space-y-1">
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-pink-600 hover:bg-pink-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-pink-300 group-hover:scale-150 transition-transform"></div> Pastel
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-amber-700 hover:bg-amber-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-amber-600 group-hover:scale-150 transition-transform"></div> Vintage
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-orange-400 group-hover:scale-150 transition-transform"></div> Retro
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-green-500 hover:bg-green-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-green-400 group-hover:scale-150 transition-transform"></div> Neon
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-slate-800 hover:bg-slate-100 transition-colors">
                <div className="w-2 h-2 rounded-full bg-slate-800 group-hover:scale-150 transition-transform"></div> Dark
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-red-400 group-hover:scale-150 transition-transform"></div> Warm
              </a>
              <a href="#" className="group flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-150 transition-transform"></div> Cold
              </a>
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
