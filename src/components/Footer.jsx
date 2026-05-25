const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-xl">
            <span className="text-accent">AD</span>
            <span className="text-paper">.</span>
          </span>
          <span className="text-border">|</span>
          <span className="font-mono text-xs text-muted">Abdullah Duwiputro</span>
        </div>

        <div className="text-center">
          <p className="font-mono text-xs text-muted">
            Praktikum 12 — Kelas D — NIM 20240140194
          </p>
          <p className="font-mono text-xs text-muted/50 mt-1">
            Built with React + Vite + Tailwind CSS
          </p>
        </div>

        <p className="font-mono text-xs text-muted">
          © {year} Abdullah Duwiputro
        </p>
      </div>
    </footer>
  )
}

export default Footer
