function CVGenerator({ userData }) {
  try {
    const [cvData, setCvData] = React.useState(null);
    const [profileImage, setProfileImage] = React.useState(userData.profileImage || '');

    React.useEffect(() => {
      const generated = generateCVData(userData);
      setCvData(generated);
    }, [userData]);

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfileImage(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleDownload = () => {
      alert('Función de descarga de CV en desarrollo. El CV se descargará como PDF.');
    };

    if (!cvData) return null;

    return (
      <div data-name="cv-generator" data-file="components/CVGenerator.js">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent mb-1">Curriculum Vitae</h2>
            <p className="text-[var(--text-secondary)]">Tu perfil profesional listo para descargar</p>
          </div>
          <button onClick={handleDownload} className="btn-primary flex items-center gap-2">
            <div className="icon-download text-lg"></div>
            Descargar PDF
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-2xl max-w-4xl mx-auto overflow-hidden">
          {/* Header Section with Gradient Background */}
          <div className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] px-8 py-10">
            <div className="flex items-start gap-8">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'}
                    alt={cvData.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                  />
                  <label className="absolute bottom-0 right-0 cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <div className="icon-camera text-lg text-[var(--primary-color)]"></div>
                    </div>
                  </label>
                </div>
              </div>
              <div className="flex-1 text-white pt-2">
                <h1 className="text-4xl font-bold mb-3">{cvData.name}</h1>
                <p className="text-xl text-white text-opacity-90 font-light mb-4">{cvData.title}</p>
                <div className="space-y-2 text-sm">
                  {cvData.email && (
                    <div className="flex items-center gap-2">
                      <div className="icon-mail text-base"></div>
                      <span>{cvData.email}</span>
                    </div>
                  )}
                  {cvData.phone && (
                    <div className="flex items-center gap-2">
                      <div className="icon-phone text-base"></div>
                      <span>{cvData.phone}</span>
                    </div>
                  )}
                  {cvData.address && (
                    <div className="flex items-center gap-2">
                      <div className="icon-map-pin text-base"></div>
                      <span>{cvData.address}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-8 space-y-8">
            {/* Professional Objectives */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                  <div className="icon-target text-xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Objetivos Profesionales</h3>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed pl-13">{cvData.objectives}</p>
            </div>

            {/* Skills */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                  <div className="icon-award text-xl text-[var(--accent-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Competencias Clave</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pl-13">
                {cvData.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-lg border-l-4 border-[var(--accent-color)]">
                    <div className="icon-check-circle text-base text-[var(--accent-color)]"></div>
                    <span className="font-medium text-[var(--text-primary)]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Development */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                  <div className="icon-briefcase text-xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Experiencia y Desarrollo</h3>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed pl-13">{cvData.development}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">Curriculum Vitae - Generado por CareerBoost</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CVGenerator component error:', error);
    return null;
  }
}