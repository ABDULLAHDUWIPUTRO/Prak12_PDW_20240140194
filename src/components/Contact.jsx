import { useState } from 'react'

const socialLinks = [
  { label: 'GitHub', handle: '@abdullahduwiputro', icon: '⌨', href: 'https://github.com' },
  { label: 'LinkedIn', handle: 'Abdullah Duwiputro', icon: '💼', href: 'https://linkedin.com' },
  { label: 'Instagram', handle: '@abdullahduwiputro', icon: '📸', href: 'https://instagram.com' },
  { label: 'Email', handle: 'abdullahduwiputro@email.com', icon: '✉', href: 'mailto:abdullahduwiputro@email.com' },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" className="py-28 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-3">// CONTACT</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-paper mb-4">
            Mari
            <span className="text-gradient"> Terhubung</span>
          </h2>
          <p className="font-body text-muted max-w-md mx-auto text-sm">
            Terbuka untuk kolaborasi, project freelance, atau sekadar ngobrol soal teknologi!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Form */}
          <div className="bg-ink border border-border rounded-2xl p-8">
            <h3 className="font-display font-bold text-paper text-xl mb-6">Kirim Pesan</h3>

            {sent ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <p className="font-display font-bold text-paper text-xl mb-2">Pesan Terkirim!</p>
                <p className="font-body text-muted text-sm">Terima kasih, saya akan segera membalas.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 font-mono text-xs text-accent border border-accent/40 px-4 py-2 rounded-full hover:bg-accent/10 transition-colors"
                >
                  Kirim lagi
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Nama *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nama lengkap kamu"
                    required
                    className="w-full bg-surface border border-border text-paper font-body text-sm px-4 py-3 rounded-xl placeholder:text-muted/40 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@kamu.com"
                    required
                    className="w-full bg-surface border border-border text-paper font-body text-sm px-4 py-3 rounded-xl placeholder:text-muted/40 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Pesan *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Hei, saya ingin berkolaborasi..."
                    required
                    className="w-full bg-surface border border-border text-paper font-body text-sm px-4 py-3 rounded-xl placeholder:text-muted/40 focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-accent text-ink font-display font-bold text-sm py-3.5 rounded-xl hover:bg-paper transition-colors duration-200 disabled:opacity-60"
                >
                  {loading ? 'Mengirim...' : 'Kirim Pesan ✦'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Social Links */}
          <div>
            <h3 className="font-display font-bold text-paper text-xl mb-6">Temukan Saya Di</h3>
            <div className="space-y-4 mb-10">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-ink border border-border rounded-xl p-4 hover:border-accent/40 transition-all duration-200 hover:-translate-x-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-xl shrink-0 group-hover:bg-accent/10 transition-colors">
                    {s.icon}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-paper text-sm">{s.label}</p>
                    <p className="font-mono text-xs text-muted">{s.handle}</p>
                  </div>
                  <span className="ml-auto text-muted group-hover:text-accent transition-colors">→</span>
                </a>
              ))}
            </div>

            {/* Location card */}
            <div className="bg-ink border border-border rounded-xl p-5 flex items-center gap-4">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-display font-semibold text-paper text-sm">Lokasi</p>
                <p className="font-body text-muted text-xs">Yogyakarta, Indonesia</p>
                <p className="font-mono text-xs text-accent mt-1">Open to remote work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
