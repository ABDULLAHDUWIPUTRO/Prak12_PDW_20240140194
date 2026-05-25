const About = () => {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Image placeholder + decorative */}
          <div className="relative flex justify-center md:justify-start">
            <div className="relative">
              {/* Card */}
              <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl bg-surface border border-border overflow-hidden relative">
                {/* Avatar placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-surface to-ink flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-accent/20 border-2 border-accent/40 mx-auto flex items-center justify-center mb-4">
                      <span className="font-display font-bold text-3xl text-accent">AD</span>
                    </div>
                    <p className="font-mono text-xs text-muted">Abdullah Duwiputro</p>
                  </div>
                </div>
                {/* Overlay decoration */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/80 to-transparent p-4">
                  <span className="font-mono text-xs text-accent">@abdullah.dev</span>
                </div>
              </div>

              {/* Floating badge - NIM */}
              <div className="absolute -bottom-4 -right-4 bg-accent text-ink rounded-xl px-4 py-3 shadow-lg">
                <p className="font-mono text-xs font-bold">NIM</p>
                <p className="font-display font-bold text-sm">20240140194</p>
              </div>

              {/* Floating badge - Class */}
              <div className="absolute -top-4 -left-4 bg-surface border border-border rounded-xl px-4 py-3 shadow-lg">
                <p className="font-mono text-xs text-muted">Kelas</p>
                <p className="font-display font-bold text-paper text-sm">D — 2024</p>
              </div>

              {/* Decorative line */}
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-6 h-32 border-r-2 border-accent/30 border-t-2 rounded-tr-xl" />
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <p className="font-mono text-accent text-sm tracking-widest mb-3">// ABOUT ME</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-paper mb-6 leading-tight">
              Halo, Saya
              <br />
              <span className="text-gradient">Abdullah!</span>
            </h2>
            <p className="font-body text-muted leading-relaxed mb-4">
              Saya adalah mahasiswa Informatika semester 4 yang memiliki passion kuat dalam 
              pengembangan web frontend. Saya menikmati proses menciptakan antarmuka yang 
              tidak hanya indah secara visual, tetapi juga nyaman digunakan.
            </p>
            <p className="font-body text-muted leading-relaxed mb-8">
              Dengan berbasis di Yogyakarta, saya terus belajar dan mengembangkan kemampuan 
              dalam React, Tailwind CSS, dan ekosistem JavaScript modern. Saya percaya bahwa 
              kode yang baik adalah seni tersendiri.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Nama', value: 'Abdullah Duwiputro' },
                { label: 'NIM', value: '20240140194' },
                { label: 'Kelas', value: 'D' },
                { label: 'Lokasi', value: 'Yogyakarta, ID' },
                { label: 'Matkul', value: 'Praktikum Web' },
                { label: 'Status', value: 'Mahasiswa Aktif' },
              ].map((item) => (
                <div key={item.label} className="bg-surface border border-border rounded-lg p-3">
                  <p className="font-mono text-xs text-muted mb-1">{item.label}</p>
                  <p className="font-body text-sm text-paper font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 bg-accent text-ink font-display font-bold text-sm px-6 py-3 rounded-full hover:bg-paper transition-colors"
            >
              Mari Berkolaborasi ✦
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
