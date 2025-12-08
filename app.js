class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <p className="text-gray-600 mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [currentView, setCurrentView] = React.useState('profile');
    const [sidebarOpen, setSidebarOpen] = React.useState(window.innerWidth >= 1024);
    const [userData, setUserData] = React.useState(null);
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showLoginModal, setShowLoginModal] = React.useState(false);
    const [darkMode, setDarkMode] = React.useState(false);

    React.useEffect(() => {
      const savedData = localStorage.getItem('userProfile');
      const savedTheme = localStorage.getItem('theme');
      if (savedData) {
        setUserData(JSON.parse(savedData));
        setIsLoggedIn(true);
      }
      if (savedTheme === 'dark') {
        setDarkMode(true);
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }, []);

    React.useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth < 1024) {
          setSidebarOpen(false);
        }
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleDarkMode = () => {
      const newMode = !darkMode;
      setDarkMode(newMode);
      if (newMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      }
    };

    const handleProfileSubmit = (profileData) => {
      setUserData(profileData);
      setIsLoggedIn(true);
      localStorage.setItem('userProfile', JSON.stringify(profileData));
      setCurrentView('recommendations');
    };

    const handleLogin = () => {
      setShowLoginModal(true);
    };

    const handleLoginSubmit = (email) => {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      if (!userData) {
        setUserData({ email, name: email.split('@')[0] });
      }
    };

    const handleLogout = () => {
      setIsLoggedIn(false);
      setUserData(null);
      localStorage.removeItem('userProfile');
      setCurrentView('profile');
    };

    return (
      <div className="min-h-screen bg-[var(--bg-secondary)]" data-name="app" data-file="app.js">
        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onLogin={handleLoginSubmit}
          />
        )}
        <TopBar 
          userData={userData}
          isLoggedIn={isLoggedIn}
          onLogin={handleLogin}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
        
        <div className="flex">
          <Sidebar 
            isOpen={sidebarOpen}
            currentView={currentView}
            onViewChange={setCurrentView}
            hasProfile={!!userData}
          />
          
          <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-[var(--sidebar-width)]' : 'ml-0'}`}>
            <div className="p-8 max-w-7xl mx-auto min-h-[calc(100vh-73px-200px)]">
              {currentView === 'profile' && (
                <ProfileForm onSubmit={handleProfileSubmit} initialData={userData} />
              )}
              {currentView === 'recommendations' && userData && (
                <JobRecommendations userData={userData} searchQuery={searchQuery} />
              )}
              {currentView === 'cv' && userData && (
                <CVGenerator userData={userData} />
              )}
              {currentView === 'settings' && (
                <Settings userData={userData} onUpdate={setUserData} />
              )}
            </div>
            <Footer sidebarOpen={sidebarOpen} />
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);