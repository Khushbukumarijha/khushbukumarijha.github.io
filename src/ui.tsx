import { useCallback, useEffect, useRef, useState, createContext, useContext } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import { ChevronLeft, ChevronRight, CirclePlus, Download, ExternalLink, Image, PencilLine, X, ZoomIn } from 'lucide-react'

export function useLocalText(key: string, initial = '') {
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem('khushbu:' + key) ?? initial }
    catch { return initial }
  })
  function update(next: string) {
    try {
      localStorage.setItem('khushbu:' + key, next)
      setValue(next)
      return true
    } catch { return false }
  }
  return [value, update] as const
}

type Preview = { src: string; alt: string }
const PreviewContext = createContext<(image: Preview) => void>(() => {})

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<Preview>()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (image && !dialog.current?.open) dialog.current?.showModal() }, [image])
  return <PreviewContext.Provider value={setImage}>
    {children}
    <dialog className="lightbox" ref={dialog} onClose={() => setImage(undefined)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} aria-labelledby="lightbox-title">
      {image && <div className="lightbox-inner">
        <header><h2 id="lightbox-title">{image.alt}</h2><button className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close image preview"><X size={20} /></button></header>
        <img src={image.src} alt={image.alt} />
      </div>}
    </dialog>
  </PreviewContext.Provider>
}

export function PreviewImage({ src, alt, className = '', label }: { src: string; alt: string; className?: string; label?: string }) {
  const preview = useContext(PreviewContext)
  return <button type="button" className={'preview-image ' + className} onClick={() => preview({ src, alt })} data-cursor={label ?? 'ENLARGE IMAGE'} aria-label={'Enlarge ' + alt}>
    <img src={src} alt={alt} loading="lazy" />
    <span className="zoom-icon" aria-hidden="true"><ZoomIn size={18} /></span>
  </button>
}

export function ImageSlot({ src, title, empty }: { src?: string; title: string; empty?: ReactNode }) {
  return <div className="image-slot">
    {src ? <PreviewImage src={src} alt={title} label="VIEW IMAGE" /> :
      <div className="image-placeholder">
        <span aria-hidden="true">{empty ?? <Image size={25} strokeWidth={1.5} />}</span>
        <span>Image pending</span>
      </div>}
  </div>
}

export function TextEditor({ id, title, initial, placeholder, link, github = false, linkedin = false, email = false, value, onSave }: {
  id: string; title: string; initial?: string; placeholder: string; link?: boolean; github?: boolean; linkedin?: boolean; email?: boolean; value?: string; onSave?: (value: string) => boolean
}) {
  const [local, saveLocal] = useLocalText(id, initial)
  const saved = value ?? local
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(saved)
  const [message, setMessage] = useState('')
  const button = useRef<HTMLButtonElement>(null)
  function submit(event: FormEvent) {
    event.preventDefault()
    let next = draft.trim()
    if ((linkedin || email) && !next) {
      setMessage('Enter the profile address before saving.')
      return
    }
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(next)) {
      setMessage('Enter a valid email address.')
      return
    }
    if (link && next) {
      try {
        const url = new URL(next)
        if (url.protocol !== 'https:' || url.username || url.password) throw new Error()
        if (github && (url.hostname !== 'github.com' || !/^\/[\w-]+\/?$/.test(url.pathname))) throw new Error()
        if (linkedin && (!(['linkedin.com', 'www.linkedin.com'].includes(url.hostname)) || !/^\/in\/[^/]+\/?$/.test(url.pathname))) throw new Error()
        next = url.href
      } catch {
        setMessage(github ? 'Enter an HTTPS GitHub profile URL, such as https://github.com/your-name.' : linkedin ? 'Enter an HTTPS LinkedIn profile URL.' : 'Enter a valid HTTPS link.')
        return
      }
    }
    if (!(onSave ?? saveLocal)(next)) {
      setMessage('This browser could not save the change.')
      return
    }
    setOpen(false)
    setMessage('Saved in this browser.')
    requestAnimationFrame(() => button.current?.focus())
  }
  return <div className="text-editor">
    {!open && <>
      {saved && !email && !linkedin && !github && (link ? <a className="text-button" href={saved} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> {title}</a> : <p className="saved-note">{saved}</p>)}
      <button type="button" ref={button} className="text-button" onClick={() => { setDraft(saved); setOpen(true); setMessage('') }}>
        {saved ? <PencilLine size={15} /> : <CirclePlus size={15} />}{saved ? 'Edit ' : 'Add '}{title.toLowerCase()}
      </button>
    </>}
    {open && <form onSubmit={submit}>
      <label htmlFor={'edit-' + id}>{title}</label>
      {link || email ? <input id={'edit-' + id} type="text" inputMode={email ? "email" : "url"} value={draft} onChange={event => setDraft(event.target.value)} placeholder={placeholder} autoFocus /> :
        <textarea id={'edit-' + id} rows={4} value={draft} onChange={event => setDraft(event.target.value)} placeholder={placeholder} autoFocus />}
      <div className="editor-actions"><button className="button primary compact" type="submit">Save</button><button className="text-button" type="button" onClick={() => { setOpen(false); setMessage(''); requestAnimationFrame(() => button.current?.focus()) }}>Cancel</button></div>
    </form>}
    <p className="live-status" role="status">{message}</p>
  </div>
}

export function EvidenceLink({ href, children, download }: { href: string; children: ReactNode; download?: boolean }) {
  return <a className="text-button" href={href} target={download ? undefined : '_blank'} rel={download ? undefined : 'noopener noreferrer'} download={download || undefined} data-cursor="OPEN EVIDENCE">
    {download ? <Download size={16} /> : <ExternalLink size={16} />}{children}
  </a>
}

export function SlideControls({ index, names, onChange, label }: { index: number; names: string[]; onChange: (index: number) => void; label: string }) {
  return <div className="slide-controls" aria-label={label}>
    <span className="slide-count" aria-hidden="true">{String(index + 1).padStart(2, '0')} <i /> {String(names.length).padStart(2, '0')}</span>
    <div className="slide-pages">
      {names.map((name, i) => <button key={name} aria-label={'Show ' + name} aria-pressed={index === i} onClick={() => onChange(i)}><span /></button>)}
    </div>
    <div className="slide-arrows">
      <button className="icon-button" onClick={() => onChange((index + names.length - 1) % names.length)} aria-label={'Previous ' + label}><ChevronLeft size={20} /></button>
      <button className="icon-button" onClick={() => onChange((index + 1) % names.length)} aria-label={'Next ' + label}><ChevronRight size={20} /></button>
    </div>
  </div>
}

export function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return <header className="section-header"><div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>{intro && <p className="section-intro">{intro}</p>}</header>
}

export function MetricChart({ values, max, labels, format, title }: { values: number[]; max: number; labels: string[]; format: (value: number) => string; title: string }) {
  return <figure className="metric-chart">
    <figcaption>{title}</figcaption>
    <div className="chart-plot" aria-hidden="true">{values.map((value, i) => <div className="chart-column" key={labels[i]}>
      <div className="chart-track"><div className="chart-bar" style={{ '--bar-height': (value / max * 100) + '%' } as CSSProperties}><span>{format(value)}</span></div></div>
      <span>{labels[i]}</span>
    </div>)}</div>
    <ul className="sr-only">{values.map((value, i) => <li key={labels[i]}>{labels[i]} {format(value)}</li>)}</ul>
  </figure>
}

export function useCarouselScroll(count: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [atStart, setStart] = useState(true)
  const [atEnd, setEnd] = useState(false)
  const sync = useCallback(() => {
    const rail = ref.current
    if (!rail) return
    setStart(rail.scrollLeft < 2)
    setEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3)
  }, [])
  useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(sync)
    observer.observe(ref.current)
    sync()
    return () => observer.disconnect()
  }, [sync, count])
  const move = (direction: number) => {
    const rail = ref.current
    const card = rail?.firstElementChild
    if (rail && card) {
      const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap)
      rail.scrollBy({ left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }
  return { ref, atStart, atEnd, sync, move }
}
