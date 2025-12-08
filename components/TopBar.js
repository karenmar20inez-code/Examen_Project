function TopBar({ userData, isLoggedIn, onLogin, onLogout, searchQuery, onSearchChange, onMenuToggle, darkMode, onToggleDarkMode }) {
  try {
    const [showDropdown, setShowDropdown] = React.useState(false);
    const dropdownRef = React.useRef(null);

    React.useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setShowDropdown(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
      <header className="bg-[var(--bg-primary)] border-b border-[var(--border-color)] sticky top-0 z-50" data-name="topbar" data-file="components/TopBar.js">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={onMenuToggle} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              <div className="icon-menu text-xl"></div>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center shadow-md">
                <div className="icon-rocket text-xl text-white"></div>
              </div>
              <h1 className="text-xl font-bold text-[var(--primary-color)]">CareerBoost</h1>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <div className="icon-search absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--text-secondary)]"></div>
              <input
                type="text"
                placeholder="Buscar empleos por título, sector o habilidad..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onToggleDarkMode}
              className="p-2 hover:bg-[var(--secondary-color)] hover:bg-opacity-30 rounded-lg transition-all"
              aria-label="Toggle dark mode"
            >
              <div className={`${darkMode ? 'icon-sun' : 'icon-moon'} text-xl text-[var(--text-primary)]`}></div>
            </button>
            {isLoggedIn && userData ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg px-3 py-2 transition-all"
                >
                  <img
                    src={userData.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'}
                    alt={userData.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-[var(--text-primary)] hidden sm:inline">{userData.name}</span>
                  <div className={`icon-chevron-down text-sm text-[var(--text-primary)] transition-transform ${showDropdown ? 'rotate-180' : ''}`}></div>
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-[var(--bg-primary)] rounded-lg shadow-lg border border-[var(--border-color)] py-2 z-50">
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-[var(--text-primary)] hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                    >
                      <div className="icon-log-out text-lg"></div>
                      <span>Cerrar Sesión</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={onLogin} className="btn-primary">
                Iniciar Sesión
              </button>
            )}
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('TopBar component error:', error);
    return null;
  }
}