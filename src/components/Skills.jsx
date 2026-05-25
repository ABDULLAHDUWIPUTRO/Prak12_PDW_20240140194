const skillsData = [
  {
    category: 'Frontend',
    icon: '⚡',
    skills: [
      { name: 'React.js', level: 80 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5 & CSS3', level: 90 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Vite', level: 75 },
    ],
  },
  {
    category: 'Tools & Platform',
    icon: '🛠',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'VS Code', level: 90 },
      { name: 'Figma (Basic)', level: 65 },
      { name: 'npm / yarn', level: 78 },
    ],
  },
  {
    category: 'Backend (Basic)',
    icon: '🔧',
    skills: [
      { name: 'Node.js', level: 60 },
      { name: 'PHP (Basic)', level: 65 },
      { name: 'MySQL', level: 58 },
    ],
  },
]

const techStack = [
  'React', 'Vite', 'Tailwind', 'JavaScript', 'HTML5', 'CSS3',
  'Git', 'GitHub', 'Node.js', 'VS Code', 'Figma', 'MySQL',
]

const SkillBar = ({ name, level }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="font-body text-sm text-paper">{name}</span>
      <span className="font-mono text-xs text-accent">{level}%</span>
    </div>
    <div className="h-1.5 bg-border rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-accent to-orange-400 rounded-full transition-all duration-1000"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
)

const Skills = () => {
  return (
    <section id="skills" className="py-28 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-3">// SKILLS</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-paper">
            Apa yang Saya
            <span className="text-gradient"> Kuasai</span>
          </h2>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="bg-ink border border-border rounded-2xl p-6 hover:border-accent/40 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-display font-bold text-paper text-lg">{group.category}</h3>
              </div>
              {group.skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          ))}
        </div>

        {/* Tech Stack Marquee */}
        <div className="border border-border rounded-2xl p-6 overflow-hidden">
          <p className="font-mono text-xs text-muted tracking-widest text-center mb-6">TECH STACK</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="bg-surface border border-border font-mono text-xs text-muted px-4 py-2 rounded-full hover:border-accent hover:text-accent transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
