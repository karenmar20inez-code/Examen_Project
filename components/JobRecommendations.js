function JobRecommendations({ userData, searchQuery }) {
  try {
    const [jobs, setJobs] = React.useState([]);

    React.useEffect(() => {
      const recommendations = generateJobRecommendations(userData);
      setJobs(recommendations);
    }, [userData]);

    const filteredJobs = jobs.filter(job => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        job.title.toLowerCase().includes(query) ||
        job.field.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
      );
    });

    return (
      <div data-name="job-recommendations" data-file="components/JobRecommendations.js">
        <div className="mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent mb-2">Empleos Recomendados</h2>
          <p className="text-[var(--text-secondary)]">Encuentra oportunidades perfectas para tu perfil</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filteredJobs.map(job => (
            <div key={job.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">{job.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm">{job.field}</p>
                </div>
                <div className="flex items-center gap-2 bg-[var(--accent-color)] bg-opacity-10 text-[var(--accent-color)] px-3 py-1 rounded-full text-sm font-bold border-2 border-[var(--accent-color)]">
                  <div className="icon-check-circle text-base"></div>
                  {job.match}%
                </div>
              </div>
              <p className="text-[var(--text-secondary)] mb-4">{job.description}</p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, idx) => (
                  <span key={idx} className="bg-[var(--secondary-color)] text-[var(--text-primary)] px-3 py-1 rounded-full text-sm font-medium border border-[var(--secondary-color)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {filteredJobs.length === 0 && (
          <div className="card text-center py-12">
            <div className="icon-search text-4xl text-[var(--text-secondary)] mb-4 mx-auto w-fit"></div>
            <p className="text-[var(--text-secondary)]">No se encontraron empleos que coincidan con tu búsqueda</p>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('JobRecommendations component error:', error);
    return null;
  }
}