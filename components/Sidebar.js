function Sidebar({ isOpen, currentView, onViewChange, hasProfile }) {
  try {
    const menuItems = [
      { id: 'profile', label: 'Datos del Perfil', icon: 'user' },
      { id: 'recommendations', label: 'Empleos Recomendados', icon: 'briefcase', disabled: !hasProfile },
      { id: 'cv', label: 'Generar CV', icon: 'file-text', disabled: !hasProfile },
      { id: 'settings', label: 'Configuración', icon: 'settings' }
    ];

    return (
      <>
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden top-[73px]"
            onClick={() => onViewChange(currentView)}
          />
        )}
        <aside 
          className={`fixed left-0 top-[73px] h-[calc(100vh-73px)] bg-[var(--bg-primary)] border-r border-[var(--border-color)] transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          style={{ width: 'var(--sidebar-width)' }}
          data-name="sidebar" 
          data-file="components/Sidebar.js"
        >
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => !item.disabled && onViewChange(item.id)}
                  disabled={item.disabled}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-105 active:scale-95 ${
                    currentView === item.id 
                      ? 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] text-white shadow-md' 
                      : item.disabled 
                        ? 'text-gray-400 cursor-not-allowed hover:scale-100' 
                        : 'text-[var(--text-primary)] hover:bg-[var(--secondary-color)] hover:bg-opacity-30'
                  }`}
                >
                  <div className={`icon-${item.icon} text-xl`}></div>
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        </aside>
      </>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}