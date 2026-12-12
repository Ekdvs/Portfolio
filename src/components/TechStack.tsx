
import React, { useEffect, useMemo, useRef, useState } from 'react'

/* ----------------------------- Types & helpers ----------------------------- */

type Badge = {
  label: string
  /** Badge background colour (hex, no #). */
  color: string
  /** Simple Icons slug used by shields.io for the logo. Leave out for no logo. */
  logo?: string
  /** Logo colour (hex or colour name). */
  logoColor?: string
}

type Group = {
  id: string
  title: string
  emoji: string
  badges: Badge[]
}

/** Builds a shields.io "for-the-badge" image URL — the same style as GitHub READMEs. */
const badgeUrl = ({ label, color, logo, logoColor = 'white' }: Badge) => {
  const text = label.replace(/-/g, '--').replace(/_/g, '__').replace(/ /g, '_')
  const logoPart = logo ? `&logo=${logo}&logoColor=${logoColor}` : ''
  return `https://img.shields.io/badge/${encodeURIComponent(text)}-${color}?style=for-the-badge${logoPart}`
}

/* ---------------------------------- Data ---------------------------------- */

const groups: Group[] = [
  {
    id: 'languages',
    title: 'Languages',
    emoji: '🌐',
    badges: [
      { label: 'JavaScript', color: 'F7DF1E', logo: 'javascript', logoColor: 'black' },
      { label: 'TypeScript', color: '3178C6', logo: 'typescript' },
      { label: 'Java', color: 'ED8B00', logo: 'openjdk' },
      { label: 'Python', color: '3776AB', logo: 'python' },
      { label: 'PHP', color: '777BB4', logo: 'php' },
      { label: 'C', color: '00599C', logo: 'c' },
      { label: 'C#', color: '239120' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    emoji: '🎨',
    badges: [
      { label: 'React', color: '20232A', logo: 'react', logoColor: '61DAFB' },
      { label: 'Next.js', color: '000000', logo: 'nextdotjs' },
      { label: 'TypeScript', color: '3178C6', logo: 'typescript' },
      { label: 'Tailwind CSS', color: '06B6D4', logo: 'tailwindcss' },
      { label: 'HTML5', color: 'E34F26', logo: 'html5' },
      { label: 'CSS3', color: '1572B6' },
      { label: 'Framer Motion', color: '0055FF', logo: 'framer' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    emoji: '⚙️',
    badges: [
      { label: 'Node.js', color: '339933', logo: 'nodedotjs' },
      { label: 'Express.js', color: '404D59', logo: 'express' },
      { label: 'Spring Boot', color: '6DB33F', logo: 'springboot' },
      { label: 'FastAPI', color: '009688', logo: 'fastapi' },
      { label: 'Socket.io', color: '010101', logo: 'socketdotio' },
      { label: 'REST API', color: 'FF6C37', logo: 'fastapi' },
      { label: 'JWT', color: '000000', logo: 'jsonwebtokens' },
      { label: 'Zod', color: '3E67B1', logo: 'zod' },
      { label: 'Prisma', color: '2D3748', logo: 'prisma' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    emoji: '🗄️',
    badges: [
      { label: 'MongoDB', color: '47A248', logo: 'mongodb' },
      { label: 'PostgreSQL', color: '4169E1', logo: 'postgresql' },
      { label: 'MySQL', color: '4479A1', logo: 'mysql' },
      { label: 'Redis', color: 'DC382D', logo: 'redis' },
      { label: 'SQL Server', color: 'CC2927' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    emoji: '☁️',
    badges: [
      { label: 'AWS', color: 'FF9900' },
      { label: 'Amazon EC2', color: 'FF9900' },
      { label: 'Amazon S3', color: '569A31' },
      { label: 'AWS Lambda', color: 'FF9900' },
      { label: 'Amazon RDS', color: '527FFF' },
      { label: 'Azure', color: '0078D4' },
      { label: 'Google Cloud', color: '4285F4', logo: 'googlecloud' },
      { label: 'Vercel', color: '000000', logo: 'vercel' },
      { label: 'Netlify', color: '00C7B7', logo: 'netlify' },
      { label: 'Render', color: '46E3B7', logo: 'render', logoColor: 'white' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps, CI/CD & MLOps',
    emoji: '🔧',
    badges: [
      { label: 'Docker', color: '2496ED', logo: 'docker' },
      { label: 'Kubernetes', color: '326CE5', logo: 'kubernetes' },
      { label: 'Jenkins', color: 'D24939', logo: 'jenkins' },
      { label: 'Git', color: 'F05032', logo: 'git' },
      { label: 'GitHub', color: '181717', logo: 'github' },
      { label: 'GitHub Actions', color: '2088FF', logo: 'githubactions' },
      { label: 'SonarQube', color: '4E9BCD', logo: 'sonarqubeserver' },
      { label: 'MLflow', color: '0194E2', logo: 'mlflow' },
      { label: 'VS Code', color: '007ACC', logo: 'visualstudiocode' },
      { label: 'Postman', color: 'FF6C37', logo: 'postman' },
      { label: 'IntelliJ IDEA', color: '000000', logo: 'intellijidea' },
    ],
  },
]

/* --------------------------------- Hooks ---------------------------------- */

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Fires once when the element enters the viewport. */
function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null)
  const [isInView, setIsInView] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

/* ------------------------------- Components ------------------------------- */

const GroupPanel: React.FC<{ group: Group; index: number }> = ({ group, index }) => {
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className="group/panel relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-700 ease-out hover:border-blue-400/30 sm:p-8"
      style={{
        transitionDelay: `${(index % 2) * 120}ms`,
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition group-hover/panel:bg-cyan-400/20" />

      <div className="relative mb-6 flex items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-lg ring-1 ring-white/10">
            {group.emoji}
          </span>
          {group.title}
        </h2>
        <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-semibold text-blue-300 ring-1 ring-blue-400/30">
          {group.badges.length}
        </span>
      </div>

      <div className="relative flex flex-wrap gap-3">
        {group.badges.map((badge, i) => (
          <img
            key={`${group.id}-${badge.label}`}
            src={badgeUrl(badge)}
            alt={badge.label}
            loading="lazy"
            className="h-7 rounded-sm transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-black/40 sm:h-8"
            style={{
              transitionDelay: isInView ? '0ms' : `${i * 40}ms`,
            }}
          />
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------- Page ---------------------------------- */

const TechStack: React.FC = () => {
  const [active, setActive] = useState<string>('all')

  const total = useMemo(() => groups.reduce((sum, g) => sum + g.badges.length, 0), [])
  const visible = groups.filter((g) => active === 'all' || g.id === active)

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        {/* Back link (swap for <Link to="/"> if you use react-router) */}
        <a
          href="/#skills"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
        >
          <span aria-hidden>←</span> Back to portfolio
        </a>

        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Tech{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Stack &amp; Tools
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Everything I have learned and use to build, ship and run software —{' '}
            <span className="font-semibold text-blue-400">{total}</span> technologies across{' '}
            {groups.length} areas.
          </p>
        </header>

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {[{ id: 'all', title: 'All' }, ...groups].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active === g.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10'
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        {/* Groups */}
        <div className="grid gap-6 lg:grid-cols-2">
          {visible.map((group, index) => (
            <div key={group.id} className={group.badges.length > 8 ? 'lg:col-span-2' : ''}>
              <GroupPanel group={group} index={index} />
            </div>
          ))}
        </div>
      </div>
      
    </main>
  )
}

export default TechStack