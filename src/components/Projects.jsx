import { useState } from 'react'

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Store',
    category: 'React App',
    description: 'Aplikasi toko online lengkap dengan fitur cart, filter produk, dan checkout menggunakan React dan Tailwind CSS.',
    tech: ['React', 'Tailwind', 'Context API'],
    color: '#FF4D1C',
    emoji: '🛍️',
    year: '2024',
    status: 'Completed',
    link: '#',
  },
  {
    id: 2,
    title: 'Weather Dashboard',
    category: 'API Integration',
    description: 'Dashboard cuaca real-time yang menampilkan data dari OpenWeather API dengan tampilan yang menarik dan informatif.',
    tech: ['React', 'REST API', 'Chart.js'],
    color: '#3B82F6',
    emoji: '🌤️',
    year: '2024',
    status: 'Completed',
    link: '#',
  },
  {
    id: 3,
    title: 'Task Manager App',
    category: 'Productivity',
    description: 'Aplikasi manajemen tugas dengan fitur drag-and-drop, kategori, dan prioritas. Data tersimpan di localStorage.',
    tech: ['React', 'LocalStorage', 'CSS3'],
    color: '#10B981',
    emoji: '✅',
    year: '2024',
    status: 'Completed',
    link: '#',
  },
  {
    id: 4,
    title: 'Blog Platform UI',
    category: 'UI Design',
    description: 'Template platform blog yang responsif dengan desain minimalis, dark mode, dan navigasi yang smooth.',
    tech: ['React', 'Tailwind', 'React Router'],
    color: '#8B5CF6',
    emoji: '📝',
    year: '2025',
    status: 'In Progress',
    link: '#',
  },
  {
    id: 5,
    title: 'Company Profile',
    category: 'Landing Page',
    description: 'Website company profile statis yang modern dengan animasi scroll, galeri foto, dan formulir kontak.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    color: '#F59E0B',
    emoji: '🏢',
    year: '2024',
    status: 'Completed',
    link: '#',
  },
  {
    id: 6,
    title: 'Portfolio v1',
    category: 'Personal',
    description: 'Versi pertama portfolio saya yang dibuat menggunakan HTML, CSS murni tanpa framework.',
    tech: ['HTML', 'CSS', 'Vanilla JS'],
    color: '#EC4899',
    emoji: '💼',
    year: '2023',
    status: 'Completed',
    link: '#',
  },
]

const filters = ['All', 'React App', 'API Integration', 'Productivity', 'UI Design', 'Landing Page', 'Personal']

const ProjectCard = ({ project }) => (
  <div className="group bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-300 hover:-translate-y-1">
    {/* Card Header */}
    <div
      className="h-36 flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: project.color + '15' }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundColor: project.color }}
      />
      <span className="text-5xl relative z-10 group-hover:scale-110 transition-transform duration-300">
        {project.emoji}
      </span>
      <div className="absolute top-3 right-3">
        <span
          className={`font-mono text-xs px-3 py-1 rounded-full ${
            project.status === 'Completed'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}
        >
          {project.status}
        </span>
      </div>
      <div className="absolute top-3 left-3">
        <span className="font-mono text-xs text-muted">{project.year}</span>
      </div>
    </div>

    {/* Card Body */}
    <div className="p-5">
      <p className="font-mono text-xs text-accent mb-1">{project.category}</p>
      <h3 className="font-display font-bold text-paper text-xl mb-2">{project.title}</h3>
      <p className="font-body text-muted text-sm leading-relaxed mb-4">{project.description}</p>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="bg-ink border border-border font-mono text-xs text-muted px-2.5 py-1 rounded-md">
            {t}
          </span>
        ))}
      </div>

      <a
        href={project.link}
        className="inline-flex items-center gap-2 font-display font-semibold text-sm text-accent hover:text-paper transition-colors"
      >
        View Project <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
      </a>
    </div>
  </div>
)

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-accent text-sm tracking-widest mb-3">// PROJECTS</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-paper mb-4">
            Karya yang
            <span className="text-gradient"> Saya Buat</span>
          </h2>
          <p className="font-body text-muted max-w-lg mx-auto text-sm">
            Beberapa project yang telah saya kerjakan selama belajar web development.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`font-mono text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-accent border-accent text-ink font-bold'
                  : 'border-border text-muted hover:border-accent/40 hover:text-paper'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-muted text-sm">Tidak ada project di kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
