function Footer({ sidebarOpen }) {
  try {
    return (
      <footer 
        className={`bg-[var(--bg-primary)] border-t-2 border-[var(--border-color)] py-12 transition-all duration-300 ${sidebarOpen ? 'lg:ml-[var(--sidebar-width)]' : 'ml-0'}`}
        data-name="footer" 
        data-file="components/Footer.js"
      >
        <div className="w-full flex justify-center px-8">
          <div className="flex flex-col items-center justify-center gap-8 text-center max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center shadow-md">
                <div className="icon-rocket text-xl text-white"></div>
              </div>
              <div>
                <h3 className="font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent">CareerBoost</h3>
                <p className="text-xs text-[var(--text-secondary)]">Tu Impulso Profesional</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a 
                href="https://instagram.com/careerboost" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md hover:shadow-lg"
                aria-label="Instagram"
              >
                <div className="icon-instagram text-xl"></div>
              </a>
              <a 
                href="mailto:contacto@careerboost.com"
                className="social-link bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] text-white shadow-md hover:shadow-lg"
                aria-label="Email"
              >
                <div className="icon-mail text-xl"></div>
              </a>
            </div>

            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                © 2025 CareerBoost. Todos los derechos reservados.
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Impulsando carreras profesionales
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}