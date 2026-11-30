import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, Layers3, Menu, X } from 'lucide-react'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/manrope/wght.css'
import { editions, navigation, person } from './content'
import { About, Achievements, Certificates, Contact, Education, FocusStrip, Hero, Industry, Profiles, Projects, Research, Rubric, Skills } from './sections'
import { publishedImage } from './published-images'
import { LightboxProvider, useLocalText } from './ui'
import './style.css'
import './editions.css'

const edition = editions.find(item => location.pathname.split('/')[1] === item.id) ?? editions[0]
const portrait = publishedImage('portrait')
document.documentElement.dataset.edition = edition.id

function EditionSelector() {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) ref.current?.removeAttribute('open')
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])
  return <details className="edition-selector" ref={ref} onKeyDown={event => {
    if (event.key === 'Escape' && ref.current?.open) {
      ref.current.open = false
      ref.current.querySelector('summary')?.focus()
    }
  }}>
    <summary title="Choose a design" aria-label={'Choose a design. Current design ' + edition.name} data-cursor="CHOOSE DESIGN"><Layers3 size={17} /><span>Designs</span></summary>
    <div className="edition-menu">{editions.map(item => <a href={item.url} key={item.id} aria-current={edition.id === item.id ? 'page' : undefined}><i /><span><b>{item.name}</b><small>{item.description}</small></span></a>)}</div>
  </details>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    let frame = 0
    const ids = navigation.map(([id]) => id)
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        let current = 'home'
        const threshold = Math.min(190, window.innerHeight * 0.34)
        for (const id of ids) {
          const node = document.getElementById(id)
          if (node && node.getBoundingClientRect().top <= threshold) current = id
        }
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contact'
        setActive(current)
        const ratio = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        document.documentElement.style.setProperty('--scroll-progress', String(Math.max(0, Math.min(1, ratio))))
      })
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    const resize = new ResizeObserver(sync)
    resize.observe(document.body)
    return () => { window.removeEventListener('scroll', sync); resize.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <div className="header-inner">
      <a className="wordmark" href="#home" onClick={() => setOpen(false)} aria-label="Khushbu Kumari Jha, home"><span className="monogram">K<span>.</span></span><span>Khushbu Jha<small>Professional Portfolio</small></span></a>
      <nav id="main-nav" className={open ? 'menu-open' : ''} aria-label="Portfolio sections">
        {navigation.map(([id, name], index) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} style={{ '--nav-hue': 32 + index * 18 } as React.CSSProperties}>{name}</a>)}
      </nav>
      <EditionSelector />
      <button ref={toggle} className="menu-toggle icon-button" aria-controls="main-nav" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
    </div>
    <div className="scroll-progress" aria-hidden="true"><i /></div>
  </header>
}

function PointerEffects() {
  const root = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const media = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    const cursor = root.current
    const label = labelRef.current
    if (!cursor || !label) return
    let frame = 0
    let surface: HTMLElement | null = null
    let magnet: HTMLElement | null = null
    function clear() {
      cursor?.removeAttribute('data-visible')
      surface?.removeAttribute('data-pointed')
      magnet?.style.removeProperty('--mx')
      magnet?.style.removeProperty('--my')
      surface = null
      magnet = null
    }
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) { clear(); return }
      const target = event.target
      const x = event.clientX
      const y = event.clientY
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!cursor || !label) return
        cursor.dataset.visible = 'true'
        cursor.style.setProperty('--cursor-x', x + 'px')
        cursor.style.setProperty('--cursor-y', y + 'px')
        const hue = target.closest<HTMLElement>('[data-hue]')?.dataset.hue ?? (edition.id === 'signal' ? '260' : edition.id === 'studio' ? '345' : '48')
        cursor.style.setProperty('--cursor-hue', hue)
        const text = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
        if (label.textContent !== text) label.textContent = text
        cursor.toggleAttribute('data-left', x > window.innerWidth - 175)
        const nextSurface = target.closest<HTMLElement>('.surface')
        if (surface !== nextSurface) surface?.removeAttribute('data-pointed')
        surface = nextSurface
        if (surface) {
          const bounds = surface.getBoundingClientRect()
          surface.dataset.pointed = 'true'
          surface.style.setProperty('--pointer-x', (x - bounds.left) + 'px')
          surface.style.setProperty('--pointer-y', (y - bounds.top) + 'px')
          surface.style.setProperty('--surface-hue', hue)
        }
        const nextMagnet = target.closest<HTMLElement>('[data-magnetic]')
        if (magnet !== nextMagnet) {
          magnet?.style.removeProperty('--mx')
          magnet?.style.removeProperty('--my')
        }
        magnet = nextMagnet
        if (magnet) {
          const bounds = magnet.getBoundingClientRect()
          magnet.style.setProperty('--mx', ((x - bounds.x - bounds.width / 2) * 0.08) + 'px')
          magnet.style.setProperty('--my', ((y - bounds.y - bounds.height / 2) * 0.14) + 'px')
        }
      })
    }
    function reset() { cancelAnimationFrame(frame); clear() }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', reset, { passive: true })
    media.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', reset)
      media.removeEventListener('change', reset)
      reset()
    }
  }, [])
  return <div ref={root} className="pointer-effects" aria-hidden="true"><span className="cursor-ring" /><span ref={labelRef} className="cursor-label" /></div>
}

function useReveal() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const observer = new IntersectionObserver(items => {
      for (const item of items) {
        if (item.isIntersecting) {
          item.target.classList.add('revealed')
          observer.unobserve(item.target)
        }
      }
    }, { threshold: 0.14 })
    document.querySelectorAll('.reveal').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

function Footer() {
  return <footer><div className="shell">
    <div className="footer-row"><a className="wordmark" href="#home"><span className="monogram">K<span>.</span></span><span>{person.name}<small>MGNM501 · Career Planning II</small></span></a><a className="text-button" href="#home"><ArrowUp size={16} /> Back to top</a></div>
    <Rubric />
  </div></footer>
}

function App() {
  const [github, setGithub] = useLocalText('github')
  const [email, setEmail] = useLocalText('email', person.email)
  const [linkedin, setLinkedin] = useLocalText('linkedin', person.linkedin)
  const profile = { github, email, linkedin }
  useReveal()
  useEffect(() => {
    if (!location.hash) return
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'instant' })
  }, [])
  return <LightboxProvider>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navigation />
    <div className="page">
      <main id="main-content">
        <Hero edition={edition.id} portrait={portrait} /><FocusStrip />
        <About portrait={portrait} /><Education /><Skills /><Projects /><Research /><Certificates /><Industry /><Achievements />
        <Profiles profile={profile} update={{ github: setGithub, email: setEmail, linkedin: setLinkedin }} /><Contact profile={profile} />
      </main>
      <Footer />
    </div>
    <PointerEffects />
  </LightboxProvider>
}

createRoot(document.getElementById('root')!).render(<App />)
