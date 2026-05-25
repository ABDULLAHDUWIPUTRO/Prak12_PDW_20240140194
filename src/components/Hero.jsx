import { useEffect, useState } from 'react'

const roles = ['Frontend Developer', 'UI/UX Enthusiast', 'React Developer', 'Web Creator']

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 50 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1))
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1))
        if (displayed.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Glow orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-muted tracking-wider">Available for projects</span>
        </div>

        {/* Name */}
        <h1
          className={`font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-none mb-4 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-paper">Abdullah</span>
          <br />
          <span className="text-gradient">Duwiputro</span>
        </h1>

        {/* Typewriter */}
        <div
          className={`font-mono text-xl md:text-2xl text-muted mb-10 h-8 flex items-center justify-center gap-1 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-accent">&gt;</span>
          <span>{displayed}</span>
          <span className="animate-blink text-accent">|</span>
        </div>

        {/* Description */}
        <p
          className={`font-body text-muted text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Mahasiswa Informatika yang passionate dalam membangun antarmuka web yang indah,
          responsif, dan fungsional dengan teknologi modern.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-400 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-accent text-ink font-display font-bold px-8 py-3.5 rounded-full hover:bg-paper transition-colors duration-200 text-sm tracking-wide"
          >
            Lihat Projects →
          </button>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-border text-paper font-display font-semibold px-8 py-3.5 rounded-full hover:border-accent hover:text-accent transition-colors duration-200 text-sm tracking-wide"
          >
            Hubungi Saya
          </button>
        </div>

        {/* Stats */}
        <div
          className={`flex justify-center gap-12 mt-20 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { num: '5+', label: 'Projects' },
            { num: '2+', label: 'Years Coding' },
            { num: '10+', label: 'Technologies' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display font-extrabold text-3xl text-accent">{s.num}</p>
              <p className="font-body text-xs text-muted mt-1 tracking-wider uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-xs text-muted tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  )
}

export default Hero
