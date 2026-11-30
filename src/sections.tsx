import { useState } from 'react'
import { Activity, Award, BarChart3, BrainCircuit, BriefcaseBusiness, ChartNoAxesCombined, ChevronLeft, ChevronRight, CircleCheck, ClipboardList, Compass, Download, CodeXml, GraduationCap, HandHeart, ImagePlus, ContactRound, Mail, Medal, Mic2, ScanLine, Sparkle, Trophy, UserRound } from 'lucide-react'
import { achievements, certificates, education, finance, hero, person, projects, skills } from './content'
import { EvidenceLink, MetricChart, PhotoUpload, PreviewImage, SectionHeader, SlideControls, TextEditor, useCarouselScroll, usePhoto } from './ui'

export function Hero({ edition, portrait }: { edition: string; portrait: ReturnType<typeof usePhoto> }) {
  const [index, setIndex] = useState(0)
  const slide = hero[index]
  const picture = portrait.src || (index === 2 ? '/art/eyewear.webp' : '/art/sculpture.webp')
  return <section id="home" className={'hero hero-' + index} data-hue={index === 1 ? '172' : index === 2 ? '40' : undefined} aria-roledescription="carousel" aria-label="Portfolio introduction">
    <span className="hero-orbit orbit-one" aria-hidden="true" /><span className="hero-orbit orbit-two" aria-hidden="true" />
    <div className="shell hero-shell">
      <div className="hero-copy" key={slide.name} aria-live="polite">
        <p className="hero-kicker"><Sparkle size={15} fill="currentColor" /> {index === 0 ? 'MBA candidate · Business analytics' : index === 1 ? 'Quantitative research · Financial analysis' : 'Applied projects · MBA coursework'}</p>
        <h1><span>{slide.first}</span><em>{slide.emphasis}</em></h1>
        <p className="hero-description">{slide.description}</p>
        <div className="hero-actions">
          <a className="button primary" href={slide.target} data-cursor={slide.label} data-magnetic>{slide.cta}</a>
          <a className="button outline" href={person.resume} download data-cursor="DOWNLOAD RESUME" data-magnetic><Download size={17} /> Download résumé</a>
        </div>
        <div className="hero-quick">
          <a href="#research" data-cursor="OPEN RESEARCH">Research</a><span aria-hidden="true" /><a href="#contact" data-cursor="CONTACT">Contact me</a>
        </div>
      </div>
      <div className="hero-visual" aria-label={portrait.src ? 'Candidate portrait' : 'Portfolio artwork and portrait placeholder'}>
        {edition === 'signal' && <div className="visual-terminal"><span><ScanLine size={18} /> Profile</span><span>MBA / 2028</span></div>}
        <div className="image-frame">
          <img key={picture} src={picture} alt={portrait.src ? 'Khushbu Kumari Jha' : ''} fetchPriority="high" />
          {!portrait.src && index === 0 && <a className="portrait-shortcut" href="#portrait" data-cursor="ADD PORTRAIT"><ImagePlus size={16} /> Add portrait</a>}
          {edition === 'signal' && <div className="image-scan" aria-hidden="true" />}
        </div>
        <div className="visual-caption"><span>{person.name}</span><span>{index === 2 && !portrait.src ? 'Illustrative eyewear' : 'MBA candidate'}</span></div>
      </div>
      <SlideControls index={index} names={hero.map(item => item.name)} onChange={setIndex} label="hero slide" />
    </div>
  </section>
}

export function FocusStrip() {
  return <div className="focus-strip"><div className="shell focus-inner">
    <a href="#skills" data-cursor="DISCOVER"><ChartNoAxesCombined size={22} /> Business Analytics</a>
    <a href="#research" data-cursor="OPEN RESEARCH"><BarChart3 size={22} /> Financial Analysis</a>
    <a href="#research" data-cursor="OPEN RESEARCH"><Activity size={22} /> Quantitative Research</a>
    <a href="#industry" data-cursor="EXPLORE"><BriefcaseBusiness size={21} /> Applied Business</a>
  </div></div>
}

export function About({ portrait }: { portrait: ReturnType<typeof usePhoto> }) {
  return <section id="about" className="section shell" data-hue="158">
    <SectionHeader eyebrow="About me" title="Curiosity, backed by evidence." />
    <div className="about-grid reveal">
      <div id="portrait" className="portrait-panel surface">
        <PhotoUpload id="portrait" title="Khushbu Kumari Jha’s portrait" photo={portrait} empty={<UserRound size={45} strokeWidth={1.15} />} />
        <p>{person.name} <span>Portrait</span></p>
      </div>
      <div className="about-copy">
        <p className="lead">I’m an MBA student at Lovely Professional University with a Bachelor of Science and an academic foundation in nursing.</p>
        <p>Studying health and coordinating community outreach taught me to pay attention to how evidence is collected and how people use it. In my MBA, I’ve applied that mindset to financial analysis, banking research and direct customer sales.</p>
        <div className="aspiration surface">
          <Compass size={26} strokeWidth={1.5} />
          <div><h3>Career aspiration</h3><p>I’m pursuing roles in business analytics and financial analysis, with interests in market research and strategic business management. I want to turn analysis into decisions teams can explain and act on.</p></div>
        </div>
      </div>
    </div>
    <details className="editorial-detail reveal">
      <summary><span>Portfolio improvement & future development</span></summary>
      <div className="improvement-body">
        <p>My next priorities are to attach certificate photographs, document future industry experience, add a GitHub profile and strengthen the banking project with a reproducible dataset and methods notes.</p>
        <TextEditor id="improvement" title="Development notes" placeholder="Describe the skills, proof or experience you plan to add." />
      </div>
    </details>
  </section>
}

export function Education() {
  return <section id="education" className="section pale-section" data-hue="46"><div className="shell">
    <SectionHeader eyebrow="Education" title="Academic journey." />
    <ol className="timeline">
      {education.map(item => <li className="timeline-item surface reveal" key={item.title}>
        <span className="timeline-marker"><GraduationCap size={21} /></span>
        <div className="timeline-period">{item.dates}</div>
        <div className="timeline-copy"><h3>{item.title}</h3><p>{item.institution} · {item.location}</p>{item.note && <p className="timeline-note">{item.note}</p>}</div>
        <strong>{item.result}</strong>
      </li>)}
    </ol>
  </div></section>
}

export function Skills() {
  const [active, setActive] = useState(0)
  const icons = [ChartNoAxesCombined, ClipboardList, BrainCircuit, HandHeart]
  const Icon = icons[active]
  return <section id="skills" className="section shell" data-hue="178">
    <SectionHeader eyebrow="Skills" title="How I work with data." intro="Tools and methods drawn from coursework, certifications and applied research." />
    <div className="skills-layout reveal">
      <div className="skill-tabs" aria-label="Skill categories">
        {skills.map((item, index) => {
          const Category = icons[index]
          return <button key={item.name} className="skill-tab surface" aria-pressed={active === index} onClick={() => setActive(index)} data-cursor="DISCOVER"><Category size={21} />{item.name}<span aria-hidden="true" /></button>
        })}
      </div>
      <div className="skill-panel surface" key={active}>
        <Icon size={40} strokeWidth={1.35} /><h3>{skills[active].name}</h3><p>{skills[active].description}</p>
        <ul className="skill-pills">{skills[active].items.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </div>
    </div>
  </section>
}

export function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  return <section id="projects" className="section projects-section" data-hue={index === 0 ? '37' : '178'}>
    <div className="shell"><SectionHeader eyebrow="Academic projects" title="Selected work." intro="Two case studies in customer-facing business and quantitative analysis." />
      <div className="project-menu">
        <div className="project-switch" aria-label="Select a project">{projects.map((item, i) => <button key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)} data-cursor="VIEW PROJECT">{item.name}</button>)}</div>
        <SlideControls index={index} names={projects.map(item => item.name + ' project')} onChange={setIndex} label="project slide" />
      </div>
      <article key={project.id} className={'project-slide surface project-' + project.id} aria-roledescription="slide" aria-label={(index + 1) + ' of ' + projects.length}>
        <div className="project-cover"><div className="project-copy">
          <p className="eyebrow">{project.type}</p>
          <h3>{project.title}</h3><p className="project-date">{project.date}</p><p>{project.summary}</p>
          <div className="project-metrics">{project.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </div>
        <figure className="project-figure"><PreviewImage src={project.image} alt={project.imageAlt} label="VIEW PROJECT" /><figcaption>{project.caption}</figcaption></figure></div>
        <div className="project-content">
          <dl className="project-details">{project.details.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
          <aside className="project-evidence">
            <h4>Project evidence</h4>
            <div className="evidence-links">{project.evidence.map(item => <EvidenceLink key={item.href} href={item.href}>{item.label}</EvidenceLink>)}</div>
            <div className="evidence-thumbs">{project.images.map(item => <PreviewImage key={item.src} src={item.src} alt={item.label} />)}</div>
            <p className="support-note">{project.gap}</p>
            <TextEditor id={project.id + '-deck'} title="Presentation link" placeholder="https://…" link />
            {project.id === 'eyewear' && <TextEditor id="vm-proof" title="Redacted receipt evidence link" placeholder="https://…" link />}
          </aside>
        </div>
      </article>
      <p className="sr-only" aria-live="polite">Showing {project.title}</p>
    </div>
  </section>
}

const years = ['FY23', 'FY24', 'FY25']
function numberFormat(value: number, digits = 2) {
  return value.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}
function formatFinance(value: number, unit: string) {
  if (unit === '%') return numberFormat(value, Number.isInteger(value) ? 0 : 2) + '%'
  if (unit === '×') return numberFormat(value) + '×'
  return '₹' + numberFormat(value, unit.includes('rounded') ? 0 : 2)
}

function Finance() {
  const [metric, setMetric] = useState(0)
  const item = finance[metric]
  return <article className="research-panel surface" aria-labelledby="finance-title">
    <div className="research-grid">
      <div className="research-copy"><p className="eyebrow">Financial statement analysis · ACCM506</p>
        <h3 id="finance-title">Balrampur Chini Mills Limited</h3>
        <p className="lead small">Financial ratio analysis, FY 2022–23 to FY 2024–25.</p>
        <p>The company produces sugar and ethanol and generates power from bagasse. I used annual reports, investor disclosures and financial-data summaries to compare liquidity, profitability, solvency and selected peer trends.</p>
        <div className="evidence-links"><EvidenceLink href="/evidence/balrampur-financial-report.docx" download>Download financial report</EvidenceLink><EvidenceLink href="/evidence/balrampur-financial-presentation.pptx" download>Download presentation</EvidenceLink></div>
      </div>
      <div className="research-graphic">
        <label htmlFor="finance-metric">Financial measure</label>
        <select id="finance-metric" value={metric} onChange={event => setMetric(Number(event.target.value))}>{finance.map((row, i) => <option key={row.label} value={i}>{row.label}</option>)}</select>
        <MetricChart values={item.values} max={item.max} labels={years} title={item.label + ' (' + item.unit + ')'} format={value => formatFinance(value, item.unit)} />
      </div>
    </div>
    <div className="research-findings">
      <div><h4>Liquidity</h4><p>The current ratio eased to 1.29 in FY25. The quick ratio held at 0.06, pointing to reliance on inventory conversion.</p></div>
      <div><h4>Profitability</h4><p>FY24 led the three-year period. FY25 net profit fell to ₹343.88 crore and ROE eased to 12.14%.</p></div>
      <div><h4>Solvency</h4><p>Debt-to-equity rose from 0.59 to 0.69 in FY25. The report discusses interest coverage without presenting a three-year series.</p></div>
    </div>
    <details className="editorial-detail"><summary>Full ratios, peer comparison & recommendations</summary>
      <div className="research-details">
        <table><caption>Balrampur Chini Mills, FY23–FY25</caption><thead><tr><th scope="col">Measure</th>{years.map(year => <th key={year} scope="col">{year}</th>)}</tr></thead>
          <tbody>{finance.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, i) => <td key={years[i]}>{formatFinance(value, row.unit)}</td>)}</tr>)}</tbody>
        </table>
        <h4>Peer comparison</h4><p>Dhampur Bio Organics’ revenue rose from ₹2,394.42 crore in FY24 to ₹2,692.98 crore in FY25. Balrampur Chini’s revenue moved from ₹5,593.74 crore to ₹5,415.38 crore. Dhampur’s EBITDA-like measure fell from ₹160.30 crore to ₹138.46 crore. Balrampur’s figures of ₹433.21 crore and ₹343.88 crore measure profit after tax. A like-for-like earnings comparison would require calculating both measures from the audited accounts on the same basis.</p>
        <h4>Recommendations & conclusion</h4><p>Implement a rolling 13-week cash forecast, review inventory and receivables, protect margins through yield and energy efficiency, and stage capital expenditure against payback and debt-service tests. The FY25 results make working-capital discipline and careful borrowing priorities.</p>
      </div>
    </details>
  </article>
}

function Lactation() {
  return <article className="research-panel surface" aria-labelledby="lactation-title">
    <div className="research-grid">
      <div className="research-copy">
        <p className="eyebrow">Quantitative education study · August–December 2025</p>
        <h3 id="lactation-title">Lactation Management Education for First-Time Mothers</h3>
        <p className="lead small">Assessing knowledge about managing selected breastfeeding problems before and after a teaching programme.</p>
        <p>The study in Bengaluru used a quantitative pre-test/post-test design with 60 primigravida mothers. The résumé records that none had received prior formal lactation education.</p>
        <EvidenceLink href={person.resume}>Résumé research summary</EvidenceLink>
        <TextEditor id="lactation-original" title="Original study report link" placeholder="https://…" link />
      </div>
      <div className="research-graphic lactation-graphic">
        <MetricChart values={[31.8, 72.9]} max={100} labels={['Pre-test', 'Post-test']} title="Mean knowledge score (%)" format={value => value.toFixed(1) + '%'} />
        <div className="stat-inline"><strong>t = 48.83</strong><strong>p &lt; 0.001</strong><span>Paired t-test</span></div>
      </div>
    </div>
    <div className="research-findings">
      <div><h4>Instrument</h4><p>40-item structured knowledge questionnaire with reported reliability of r = 0.82.</p></div>
      <div><h4>Intervention</h4><p>40-minute audio-visual teaching programme delivered in English and Kannada.</p></div>
      <div><h4>Statistical analysis</h4><p>SPSS 20.0, paired t-test for score changes and chi-square for demographic associations (reported p &gt; 0.05).</p></div>
    </div>
    <details className="editorial-detail"><summary>Study findings & evidence status</summary>
      <div className="research-details"><p>The résumé reports a 41.0-point gain. The displayed rounded means are 31.8% and 72.9%. Participants scored higher on the knowledge questionnaire after the session. The study summary reports knowledge scores, and clinical outcomes were outside its stated scope.</p><p>The résumé is the available source for these results. The original study report can be attached when available.</p></div>
    </details>
  </article>
}

export function Research() {
  const [active, setActive] = useState(0)
  return <section id="research" className="section pale-section" data-hue="162"><div className="shell">
    <SectionHeader eyebrow="Research portfolio" title="A closer look at the data." intro="Financial performance across three years and a quantitative study of education outcomes." />
    <div className="research-switch" aria-label="Select a research work">
      <button aria-pressed={active === 0} onClick={() => setActive(0)} data-cursor="OPEN RESEARCH"><BarChart3 size={19} /> Financial ratio analysis</button>
      <button aria-pressed={active === 1} onClick={() => setActive(1)} data-cursor="OPEN RESEARCH"><Activity size={19} /> Lactation education study</button>
    </div>
    {active === 0 ? <Finance /> : <Lactation />}
  </div></section>
}

export function Certificates() {
  const rail = useCarouselScroll(certificates.length)
  return <section id="certifications" className="section shell" data-hue="44">
    <SectionHeader eyebrow="Certifications & skill development" title="Learning in practice." />
    <div className="gallery-toolbar"><p>Certificate images are saved in this browser and appear across the three designs on this site.</p><div className="slide-arrows"><button className="icon-button" disabled={rail.atStart} onClick={() => rail.move(-1)} aria-label="Previous certificates"><ChevronLeft size={20} /></button><button className="icon-button" disabled={rail.atEnd} onClick={() => rail.move(1)} aria-label="Next certificates"><ChevronRight size={20} /></button></div></div>
    <div className="certificate-rail" ref={rail.ref} onScroll={rail.sync} tabIndex={0} aria-label="Certificate gallery">
      {certificates.map(item => <article className="certificate surface" key={item.id}>
        <PhotoUpload id={'cert-' + item.id} title={item.name + ' certificate'} empty={<Award size={44} strokeWidth={1.1} />} />
        <p className="cert-issuer">{item.issuer}</p><h3>{item.name}</h3>
        <p className="cert-date">{item.date || 'Completion date to add'}</p><p>{item.skills}</p>
        {item.proof && <EvidenceLink href={item.proof}>View certificate evidence</EvidenceLink>}
        {!item.date && <TextEditor id={'cert-date-' + item.id} title="Completion date" placeholder="Enter the date shown on the certificate." />}
      </article>)}
    </div>
  </section>
}

export function Industry() {
  return <section id="industry" className="section industry-section" data-hue="142"><div className="shell">
    <SectionHeader eyebrow="Industry & competition evidence" title="Practical exposure." />
    <div className="industry-grid reveal">
      <article className="industry-feature surface"><BriefcaseBusiness size={30} /><p className="eyebrow">Applied business experience</p><h3>VM Elementals sales initiative</h3><p>Practised customer outreach, follow-up and payment tracking through the documented eyewear project.</p><EvidenceLink href="/evidence/vm-elementals-redacted.pdf">View project evidence</EvidenceLink></article>
      <article className="industry-feature surface"><Trophy size={30} /><p className="eyebrow">Competition recognition</p><h3>Olympiad gold medal</h3><p>Recognition recorded in the résumé. The event name and date can be added with the certificate.</p><a className="text-button" href="#olympiad-proof" onClick={() => document.querySelector<HTMLDetailsElement>('#olympiad-proof')?.setAttribute('open', '')} data-cursor="VIEW EVIDENCE">Competition evidence</a></article>
    </div>
    <details className="editorial-detail reveal"><summary>Add internship, industry or hackathon evidence</summary><div className="pending-evidence">
      <div><p>Use this space for a verified role, dates, responsibilities and learning outcomes when evidence is available.</p><TextEditor id="industry-notes" title="Experience details" placeholder="Role, organisation, dates and what you contributed." /><TextEditor id="industry-link" title="Supporting evidence link" placeholder="https://…" link /></div>
      <PhotoUpload id="industry-photo" title="Internship or competition proof" />
    </div></details>
  </div></section>
}

export function Achievements() {
  const icons = [HandHeart, Mic2, GraduationCap, Medal]
  return <section id="achievements" className="section shell" data-hue="35">
    <SectionHeader eyebrow="Achievements · leadership · volunteering" title="Beyond the classroom." />
    <div className="achievements-list">
      {achievements.map((item, i) => {
        const Icon = icons[i]
        return <details id={item.id === 'olympiad' ? 'olympiad-proof' : undefined} className="achievement surface reveal" key={item.id}>
          <summary><span className="achievement-icon"><Icon size={24} /></span><span><span className="eyebrow">{item.type}</span><strong>{item.title}</strong></span></summary>
          <div className="achievement-body"><div><p>{item.text}</p><EvidenceLink href={person.resume}>Résumé evidence</EvidenceLink><TextEditor id={item.id + '-link'} title="Supporting evidence link" placeholder="https://…" link /></div><PhotoUpload id={'achievement-' + item.id} title={item.title + ' evidence'} /></div>
        </details>
      })}
    </div>
  </section>
}

export type ProfileData = { email: string; linkedin: string; github: string }
type ProfileEditors = Record<keyof ProfileData, (value: string) => boolean>

function ProfileActions({ profile, edit = false }: { profile: ProfileData; edit?: boolean }) {
  return <div className="profile-actions">
    <a className="button profile-link profile-email" href={'mailto:' + profile.email} data-cursor="CONTACT" data-magnetic><Mail size={20} /> Email</a>
    <a className="button profile-link profile-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="OPEN LINKEDIN" data-magnetic><ContactRound size={20} /> LinkedIn</a>
    {profile.github ? <a className="button profile-link profile-github" href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor="OPEN GITHUB" data-magnetic><CodeXml size={20} /> GitHub</a> :
      <a className="button profile-link profile-github" href="#github-editor" onClick={() => {
        const editor = document.querySelector<HTMLDetailsElement>('.profile-editors')
        if (editor) editor.open = true
        if (edit) editor?.querySelector<HTMLButtonElement>('#github-editor button')?.focus()
      }} data-cursor="ADD GITHUB"><CodeXml size={20} /> Add GitHub</a>}
  </div>
}
export function Profiles({ profile, update }: { profile: ProfileData; update: ProfileEditors }) {
  return <section id="profiles" className="section pale-section" data-hue="218"><div className="shell profiles-grid">
    <SectionHeader eyebrow="Professional profiles" title="Find me online." intro="View my professional profile, reach me by email, or download my résumé." />
    <div className="profile-content surface">
      <ProfileActions profile={profile} edit />
      <a className="verified-email" href={'mailto:' + profile.email}>{profile.email}</a>
      <EvidenceLink href={person.resume} download>Download résumé</EvidenceLink>
      <details className="editorial-detail profile-editors">
        <summary>Edit profile links</summary>
        <p>Edits are saved in this browser.</p>
        <div id="github-editor"><TextEditor id="github" title="GitHub profile URL" placeholder="https://github.com/your-name" link github value={profile.github} onSave={update.github} /></div>
        <TextEditor id="linkedin" title="LinkedIn profile URL" placeholder="https://www.linkedin.com/in/your-name/" link linkedin value={profile.linkedin} onSave={update.linkedin} />
        <TextEditor id="email" title="Email address" placeholder="name@example.com" email value={profile.email} onSave={update.email} />
      </details>
    </div>
  </div></section>
}
export function Contact({ profile }: { profile: ProfileData }) {
  return <section id="contact" className="contact-section" data-hue="55"><div className="shell">
    <p className="eyebrow"><Sparkle size={15} fill="currentColor" /> Contact</p>
    <h2>Let’s talk about what<br /> the data can tell us.</h2>
    <p>I’m interested in opportunities and conversations in analytics, finance and research.</p>
    <ProfileActions profile={profile} />
  </div></section>
}

const rubric = [
  ['Career aspiration & introduction', '3', '#about'],
  ['Academic and technical projects', '6', '#projects'],
  ['Certifications and skill development', '5', '#certifications'],
  ['Internship, industry and competition evidence', '5', '#industry'],
  ['Research, innovation, leadership and volunteering', '4', '#research'],
  ['Technical and professional profiles', '4', '#profiles'],
  ['Structure, presentation and completeness', '3', '#home'],
]
export function Rubric() {
  return <details className="rubric"><summary><CircleCheck size={17} /> MGNM501 portfolio rubric</summary>
    <ul>{rubric.map(([name, marks, target]) => <li key={name}><a href={target}>{name}</a><span>{marks} marks</span></li>)}</ul>
    <p>Total 30 marks. The assignment lists 30 hours of relevant LinkedIn Learning courses and a BSmart case study as eligibility requirements.</p>
  </details>
}
