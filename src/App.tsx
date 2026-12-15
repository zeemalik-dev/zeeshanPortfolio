import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { capabilityGroups } from './capabilities'
import { projects, type MobileShot, type Project, type Shot } from './projects'


const email = 'zeemalik0110@gmail.com'
const whatsapp = 'https://wa.me/923097325208?text=Hi%20Zeeshan%2C%20I%27d%20like%20to%20discuss%20building%20a%20digital%20product.'
const consultation = 'https://wa.me/923097325208?text=Hi%20Zeeshan%2C%20could%20we%20find%20a%20time%20for%20a%20consultation%3F'
const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/zeeshan-malik-0749a7252'],
  ['GitHub', 'https://github.com/zeemalik-dev'],
  ['Upwork', 'https://www.upwork.com/freelancers/~01d8d332a61fe08ea5'],
]
const navigation = [['Home', '#home'], ['Work', '#work'], ['Services', '#services'], ['About', '#about'], ['Contact', '#contact']]
const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-15'
const mono = 'font-mono text-sm uppercase tracking-[.085em]'
const headline = 'text-[clamp(3.1rem,7.4vw,7rem)] font-extrabold leading-[.92] tracking-[-.085em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-5 text-sm font-extrabold transition-colors'
const primary = `${button} bg-cobalt text-white hover:bg-ink`
const secondary = `${button} border border-rule hover:border-ink`
const textLink = 'inline-flex min-h-11 items-center gap-2 font-bold underline decoration-current/35 underline-offset-5 hover:decoration-current'

function Icon({ kind = 'up', className = 'size-4' }: { kind?: 'up' | 'down' | 'right' | 'left' | 'plus' | 'close' | 'menu'; className?: string }) {
  const paths = { up: 'M5 15 15 5M6 5h9v9', down: 'M10 3v14m-5-5 5 5 5-5', right: 'M3 10h14m-5-5 5 5-5 5', left: 'M17 10H3m5-5-5 5 5 5', plus: 'M10 3v14M3 10h14', close: 'm5 5 10 10M15 5 5 15', menu: 'M3 6h14M3 14h14' }
  return <svg aria-hidden="true" className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind]} /></svg>
}

function Mark({ className = 'size-8' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M24 2v44M2 24h44M8.4 8.4l31.2 31.2m0-31.2L8.4 39.6" /><circle cx="24" cy="24" r="11" /></svg>
}

function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`${mono} ${className}`}>{children}</p>
}

function Image({ file, alt, className = '', eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [error, setError] = useState(false)
  return error
    ? <div role="img" aria-label={`${alt} — image unavailable`} className="grid min-h-40 place-items-center bg-rule p-5 text-center text-sm text-ink">Image unavailable</div>
    : <img src={`${import.meta.env.BASE_URL}portfolio/${file}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onError={() => setError(true)} className={className} />
}

function Header() {
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <header onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); toggle.current?.focus() } }} className="sticky top-0 z-30 border-b border-rule bg-paper">
      <div className={`${wrap} flex h-[70px] items-center justify-between gap-4`}>
        <a href="#home" className="inline-flex min-h-11 items-center gap-3 text-sm font-extrabold" aria-label="Zeeshan Malik — home" onClick={() => setMenu(false)}>
          <span aria-hidden="true" className="grid size-9 place-items-center bg-ink font-mono text-sm tracking-tighter text-white">ZM<span className="sr-only">.</span></span>
          Zeeshan Malik
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navigation.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-bold hover:text-cobalt">{label}</a>)}
        </nav>
        <a href="#contact" className={`${button} hidden bg-ink text-white hover:bg-cobalt md:inline-flex`}>Let's Talk <Icon /></a>
        <button ref={toggle} type="button" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close navigation' : 'Open navigation'} className="grid size-11 place-items-center border border-rule md:hidden" onClick={() => setMenu(!menu)}><Icon kind={menu ? 'close' : 'menu'} className="size-5" /></button>
      </div>
      <nav id="mobile-menu" hidden={!menu} aria-label="Mobile" className="border-t border-rule md:hidden">
        <div className={`${wrap} py-3`}>
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={event => {
            setMenu(false)
            const target = document.querySelector<HTMLElement>(href)
            if (target) { event.preventDefault(); window.history.pushState(null, '', href); target.focus({ preventScroll: true }); target.scrollIntoView() }
          }} className="flex min-h-12 items-center justify-between border-b border-rule font-bold last:border-0">{label}<Icon /></a>)}
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" tabIndex={-1} className={`${wrap} pt-8 pb-10 lg:pt-11 lg:pb-14`}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule pb-4">
        <Label className="text-cobalt">Independent software engineer</Label>
        <span className="inline-flex items-center gap-2.5 text-sm font-bold text-copy"><span className="size-2 rounded-full bg-[#38834c]" /> Available for projects</span>
      </div>
      <div className="grid items-end gap-8 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2.63fr)] md:gap-9 lg:gap-15 lg:pt-11">
        <div className="animate-arrive md:col-start-2 md:row-start-1">
          <h1 className={`${headline} tracking-[-.068em] md:text-[clamp(3.45rem,7vw,6.8rem)]`}>
            I build digital<br className="hidden md:block" /> products that solve <em className="block font-serif text-[1.12em] font-normal leading-[.88] tracking-[-.065em] text-cobalt">real problems.</em>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-copy lg:mt-7 lg:text-lg">I'm Zeeshan, a software engineer working across mobile, web, SaaS, and AI. I help turn ideas into reliable digital products, from the first conversation to production.</p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            <a href="#contact" className={primary}>Discuss Your Project <Icon /></a>
            <a href="#work" className={secondary}>Explore My Work <Icon kind="down" /></a>
          </div>
        </div>
        <figure className="relative w-full max-w-[285px] animate-arrive [animation-delay:100ms] md:col-start-1 md:row-start-1 md:max-w-none">
          <div className="relative aspect-[750/1003] bg-[#606260]">
            <Image file="zeeshan" alt="Professional portrait of Zeeshan Malik" eager className="size-full object-contain grayscale" />
            <div aria-hidden="true" className="absolute top-0 right-0 grid size-12 place-items-center bg-cobalt text-white sm:size-15"><Mark className="size-7 sm:size-8" /></div>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-rule pt-3 text-sm">
            <strong>Zeeshan Malik</strong><span className="text-copy">Lahore, Pakistan</span>
          </figcaption>
        </figure>
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-copy lg:mt-12">
        <Label>Mobile / Full-stack / Digital products</Label>
        <Label>Based in Lahore · Working worldwide</Label>
      </div>
    </section>
  )
}

function ProjectPreview({ shot, onOpen, label, className = '' }: { shot: Shot; onOpen: () => void; label: string; className?: string }) {
  return <button type="button" onClick={onOpen} aria-label={label} className={`group relative block w-full overflow-hidden rounded-sm text-left ${className}`}>
    <Image file={shot.file} alt={shot.alt} className="aspect-video w-full object-contain transition-[filter] duration-500 group-hover:brightness-110" />
    <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-md transition-[background-color,transform] duration-300 group-hover:bg-lime motion-safe:group-hover:-translate-y-1 sm:right-5 sm:bottom-5"><Icon className="size-5" /></span>
  </button>
}

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: (index: number) => void }) {
  const element = useRef<HTMLElement>(null)
  const [arrived, setArrived] = useState(false)
  useEffect(() => {
    if (!project.banner || !element.current || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setArrived(true)
        observer.disconnect()
      }
    }, { threshold: .16 })
    observer.observe(element.current)
    return () => observer.disconnect()
  }, [project.banner])

  const number = String(index + 1).padStart(2, '0')
  const open = () => onOpen(index)
  const reverse = index % 2 === 0
  if (!project.banner) return (
    <article className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-rule py-5 sm:gap-x-7">
      <Label className="self-start pt-1 text-cobalt">{number}</Label>
      <div>
        <h3 className="text-[1.35rem] font-extrabold tracking-[-.055em] sm:text-3xl">{project.title}</h3>
        <p className="mt-1 text-sm text-copy">{project.category}</p>
      </div>
      <button type="button" onClick={open} aria-label={`Open ${project.title} case study`} className="grid size-11 place-items-center rounded-full border border-rule transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"><Icon /></button>
    </article>
  )
  return (
    <article ref={element} className={`grid min-w-0 items-center gap-5 border-b border-rule py-7 sm:py-9 lg:gap-15 lg:py-12 ${reverse ? 'md:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]' : 'md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]'}`}>
      <div className={reverse ? 'md:col-start-2 md:row-start-1' : ''}>
        <Label className="text-cobalt">{number} / {project.category}</Label>
        <h3 className="mt-2.5 text-4xl leading-[.95] font-extrabold tracking-[-.075em] lg:text-6xl">{project.title}</h3>
        <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-copy">{project.description}</p>
        <button type="button" className={`${textLink} mt-2 hover:text-cobalt`} aria-label={`Read the ${project.title} case study`} onClick={open}>View case study <Icon /></button>
      </div>
      <div className={`min-w-0 ${reverse ? 'md:col-start-1 md:row-start-1' : ''} ${arrived ? 'motion-safe:animate-project-enter' : ''}`}>
        <ProjectPreview shot={project.banner} onOpen={open} label={`Open ${project.title} case study`} className="bg-ink" />
      </div>
    </article>
  )
}

function Work({ onOpen }: { onOpen: (index: number) => void }) {
  const flagship = projects[0]
  return (
    <section id="work" tabIndex={-1} className="border-t border-rule bg-[#efefe9] py-15 sm:py-22 lg:py-25">
      <div className={wrap}>
        <Label className="text-cobalt">01 / Portfolio</Label>
        <div className="mt-4 mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <h2 className={headline}>Selected <em className="font-serif font-normal text-cobalt">work.</em></h2>
          <div className="max-w-[35ch]">
            <Label className="mb-2 text-cobalt">{projects.length} Projects</Label>
            <p className="text-base leading-relaxed text-copy">A selection of products I've worked on, from industry marketplaces to tools for everyday operations.</p>
          </div>
        </div>
        <article className="bg-ink text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 sm:px-7">
            <Label>01 / Flagship case study</Label><Label className="text-lime">Marketplace · Mobile & web</Label>
          </div>
          <ProjectPreview shot={flagship.banner!} onOpen={() => onOpen(0)} label="Open BarberzHub case study" className="bg-[#0d1320]" />
          <div className="grid items-end gap-5 p-5 sm:grid-cols-[1fr_1fr_auto] sm:p-7">
            <h3 className="text-4xl font-extrabold tracking-[-.075em] lg:text-6xl">{flagship.title}</h3>
            <p className="max-w-[42ch] text-sm leading-relaxed text-[#dadbd6] sm:text-base">{flagship.description}</p>
            <button type="button" onClick={() => onOpen(0)} className={`${button} justify-self-start bg-lime text-ink hover:bg-white`}>View case study <Icon /></button>
          </div>
        </article>
        <div className="mt-4">
          {projects.slice(1).map((project, index) => <ProjectRow key={project.title} project={project} index={index + 1} onOpen={onOpen} />)}
        </div>
        <details className="mt-9 border-y border-rule">
          <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-extrabold [&::-webkit-details-marker]:hidden">Earlier Work & Experiments <Icon kind="plus" /></summary>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 pb-4 text-sm text-copy">{['Bhai Chara', 'United Proposal', 'Spot Brighton'].map(title => <li key={title}>{title}</li>)}</ul>
        </details>
      </div>
    </section>
  )
}

function PhoneFrame({ shot }: { shot: MobileShot }) {
  return <div className={`mx-auto w-full max-w-[255px] ${shot.framed ? '' : 'rounded-[1.85rem] bg-ink p-[5px] ring-1 ring-black/20'}`}>
    <Image file={shot.file} alt={shot.alt} className={`block h-auto w-full object-contain ${shot.framed ? '' : 'rounded-[1.55rem]'}`} />
  </div>
}

function StudySection({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`min-w-0 border-t border-rule pt-4 ${className}`}>
    <h3 className="text-lg font-extrabold">{title}</h3>
    <div className="mt-2 text-sm leading-relaxed text-copy sm:text-base">{children}</div>
  </section>
}

function CaseStudy({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const study = project.caseStudy
  useEffect(() => {
    const el = dialog.current
    const previous = document.activeElement as HTMLElement | null
    el?.showModal()
    close.current?.focus()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { el?.close(); document.body.style.overflow = oldOverflow; previous?.focus({ preventScroll: true }) }
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="case-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === dialog.current) onClose() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_24px)] max-w-[1040px] overflow-y-auto overscroll-contain bg-paper text-ink shadow-2xl backdrop:bg-ink/75 motion-safe:open:animate-study-enter">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-rule bg-paper px-4 py-2 sm:px-8">
        <Label className="text-cobalt">Case study / {String(index + 1).padStart(2, '0')}</Label>
        <button ref={close} type="button" aria-label="Close case study" onClick={onClose} className="grid size-11 place-items-center rounded-full border border-rule hover:bg-ink hover:text-white"><Icon kind="close" className="size-5" /></button>
      </div>
      <div className="p-5 sm:p-9">
        <Label className="text-copy">{project.category}</Label>
        <h2 id="case-title" className="mt-3 text-[clamp(2.45rem,7vw,6rem)] leading-none font-extrabold tracking-[-.075em]">{project.title}</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-copy">{study ? project.description : project.overview ?? project.description}</p>
        {project.link && <a className={`${textLink} mt-2 text-cobalt`} href={project.link} target="_blank" rel="noreferrer">Visit official website <Icon /></a>}
        {project.banner && (
          <figure className="mt-6">
            <Image file={project.banner.file} alt={project.banner.alt} className="block h-auto w-full object-contain" />
          </figure>
        )}
        {study ? <>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-8">
            <StudySection title="Overview">
              <p>{project.overview ?? project.description}</p>
              {(study.client || study.dates) && <dl className="mt-3 space-y-1">
                {study.client && <div><dt className="inline font-bold text-ink">Client: </dt><dd className="inline">{study.client}</dd></div>}
                {study.dates && <div><dt className="inline font-bold text-ink">Dates: </dt><dd className="inline">{study.dates}</dd></div>}
              </dl>}
            </StudySection>
            <StudySection title="The problem"><p>{study.problem}</p></StudySection>
            <StudySection title="Key features"><ul className="list-disc space-y-1 pl-5">{study.features.map(feature => <li key={feature}>{feature}</li>)}</ul></StudySection>
            {study.implementation && <StudySection title="How we built it"><p>{study.implementation}</p></StudySection>}
            {project.contribution && <StudySection title="My role"><p>{project.contribution}</p></StudySection>}
            {study.outcome && <StudySection title="Outcome"><p>{study.outcome}</p></StudySection>}
          </div>
        </> : (project.contribution || project.stack) && <div className="mt-7 grid gap-5 sm:grid-cols-2 sm:gap-8">
          {project.contribution && <StudySection title="My contribution"><p>{project.contribution}</p></StudySection>}
          {project.stack && <StudySection title="Technology"><p>{project.stack.join(' · ')}</p></StudySection>}
        </div>}
        {project.assetNote && <p className="mt-6 border-t border-rule pt-4 text-sm text-copy">{project.assetNote}</p>}
        {project.mobileScreens && <StudySection title="Mobile screens" className="mt-8">
          <ol className={`mt-4 grid items-start gap-6 px-3 sm:px-0 ${project.mobileScreens.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
            {project.mobileScreens.map((shot, i) => <li key={shot.file} className="min-w-0">
              <figure>
                <PhoneFrame shot={shot} />
                <figcaption className="mt-3 text-center text-sm"><span className="mr-2 font-mono text-cobalt">0{i + 1}</span>{shot.alt}</figcaption>
              </figure>
            </li>)}
          </ol>
        </StudySection>}
      </div>
    </dialog>
  )
}

const services = [
  ['Mobile Application Development', 'iOS and Android apps designed around the way people actually use them, with Flutter, Dart, Firebase, and Supabase where they fit.'],
  ['Web Applications & SaaS', 'Customer portals, dashboards, and subscription products that give users and teams the right tools for their work.'],
  ['Backend & API Development', 'The infrastructure behind the interface: business logic, APIs, databases, authentication, and integrations.'],
  ['AI-Powered Applications', 'Assistants, search, and automation tied to a specific business task, with clear boundaries and human oversight where needed.'],
]

function Services() {
  return <section id="services" tabIndex={-1} className={`${wrap} grid gap-9 py-16 sm:py-23 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
    <div>
      <Label className="text-cobalt">02 / Services</Label>
      <h2 className={`${headline} mt-5`}>What I<br className="hidden lg:block" /> <em className="font-serif font-normal text-cobalt">can build.</em></h2>
      <p className="mt-5 max-w-[37ch] leading-relaxed text-copy">Work with me on a complete product or on the part of an existing system that needs attention.</p>
    </div>
    <ol className="border-t border-rule">
      {services.map(([title, description], i) => <li key={title} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-rule py-5 sm:grid-cols-[3rem_1fr] sm:py-6">
        <span className={`${mono} pt-1 text-cobalt`}>0{i + 1}</span>
        <div><h3 className="text-xl font-extrabold tracking-[-.04em] sm:text-2xl">{title}</h3><p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-copy sm:text-base">{description}</p></div>
      </li>)}
    </ol>
  </section>
}

function Capabilities() {
  const [active, setActive] = useState<string | null>('mobile')
  const focusCategory = (id: string) => {
    setActive(id)
    const item = document.getElementById(`cap-${id}`)
    item?.focus({ preventScroll: true })
    item?.scrollIntoView({ block: 'center' })
  }
  return <section id="capabilities" className="bg-ink py-15 text-white sm:py-23">
    <div className={`${wrap} grid gap-9 lg:grid-cols-[.82fr_1.18fr] lg:gap-16`}>
      <div>
        <Label className="text-lime">03 / Engineering toolkit</Label>
        <h2 className="mt-5 text-[clamp(2.8rem,5.4vw,5.15rem)] leading-[.94] font-extrabold tracking-[-.075em]">Capabilities & <em className="block font-serif font-normal text-lime">technical expertise.</em></h2>
        <p className="mt-5 max-w-[39ch] leading-relaxed text-[#d0d1cc]">From the interface people use to the infrastructure that keeps it running. This is my broader toolkit, not a stack shared by every project.</p>
        <div className="mt-6 grid max-w-[390px] border-t border-[#494b45]">
          {[['web-saas', 'Full-stack product engineering'], ['ai', 'AI engineering & RAG'], ['cloud-storage', 'Cloud infrastructure & AWS']].map(([id, label]) =>
            <button key={id} type="button" onClick={() => focusCategory(id)} className="flex min-h-12 items-center justify-between gap-2 border-b border-[#494b45] text-left text-sm font-bold hover:text-lime">{label} <Icon kind="right" /></button>
          )}
        </div>
      </div>
      <div className="border-t border-[#494b45]">
        {capabilityGroups.map((group, index) => {
          const open = active === group.id
          return <div key={group.id} className="border-b border-[#494b45]">
            <h3>
              <button id={`cap-${group.id}`} aria-expanded={open} aria-controls={`tools-${group.id}`} type="button" onClick={() => setActive(open ? null : group.id)} className={`flex min-h-14 w-full items-center gap-3 py-3 text-left text-base font-bold hover:text-lime sm:gap-5 ${open ? 'text-lime' : ''}`}>
                <span className={`${mono} text-lime`}>{String(index + 1).padStart(2, '0')}</span>
                <span className="grow">{group.title}</span>
                <Icon className={`size-5 shrink-0 transition-transform ${open ? 'rotate-45' : ''}`} kind="plus" />
              </button>
            </h3>
            <div id={`tools-${group.id}`} hidden={!open} className="pb-5 pl-8 sm:pl-10">
              <p className="max-w-[57ch] text-sm leading-relaxed text-[#d0d1cc] sm:text-base">{group.businessOutcome}</p>
              <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2 text-sm sm:grid-cols-2">{group.items.map(item => <li key={item} className="flex items-baseline gap-2"><span aria-hidden="true" className="text-lime">·</span>{item}</li>)}</ul>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}

const steps = [
  { name: 'Discuss', lens: 'Idea', title: 'Start with the people using it.', text: 'I ask who needs the product and what gets in their way. For a marketplace like BarberzHub, a shop filling an open chair has different needs from a barber looking for work.', shot: 0, art: 'barberzhub-discuss' },
  { name: 'Plan', lens: 'Architecture', title: 'Map the roles and the data.', text: 'I define what each user should be able to do, what data needs to cross between roles, and which parts should be built first.', shot: 2, art: 'barberzhub-plan' },
  { name: 'Build', lens: 'Design & development', title: 'Build the workflow end to end.', text: 'I connect the screens to real data and integrations, then test the whole path. A listing flow has to work for the person posting and the person searching.', shot: 1, art: 'barberzhub-build' },
  { name: 'Launch', lens: 'Real product', title: 'Get the product into real hands.', text: 'I test release builds, prepare the web and mobile environments, and work through the checks needed for an app-store release.', shot: 0 },
  { name: 'Improve', lens: 'Iteration', title: 'Refine what people actually use.', text: 'After launch, I use feedback to prioritize fixes, improve existing journeys, and decide which additions will be useful.', shot: 3, art: 'barberzhub-improve' },
]

function Process({ onOpen }: { onOpen: () => void }) {
  const [selected, setSelected] = useState(0)
  const step = steps[selected]
  const shot = projects[0].mobileScreens![step.shot]
  return <section id="process" className={`${wrap} py-16 sm:py-23`}>
    <Label className="text-cobalt">04 / How I work</Label>
    <h2 className={`${headline} mt-4 mb-8`}>From idea <em className="font-serif font-normal text-cobalt">to reality.</em></h2>
    <div className="bg-cobalt text-white">
      <div role="group" aria-label="Development stages" className="grid grid-cols-2 gap-px bg-white/30 p-px sm:grid-cols-5">
        {steps.map(({ name }, index) => <button key={name} type="button" onClick={() => setSelected(index)} aria-pressed={index === selected} className={`flex min-h-12 items-center justify-center gap-2 p-2 text-sm font-extrabold transition-colors ${index === selected ? 'bg-white text-cobalt' : 'bg-cobalt text-white hover:bg-[#1e3da8]'}`}><span className="font-mono text-sm">0{index + 1}</span> {name}</button>)}
      </div>
      <div className="grid gap-7 p-5 sm:grid-cols-[1fr_1fr] sm:items-center sm:p-9 lg:gap-12 lg:p-12">
        <div aria-live="polite">
          <Label className="text-lime">{step.lens} / BarberzHub</Label>
          <h3 className="mt-3 text-3xl leading-[1.02] font-extrabold tracking-[-.065em] sm:text-5xl">{step.title}</h3>
          <p className="mt-4 max-w-[44ch] leading-relaxed">{step.text}</p>
          <button type="button" onClick={onOpen} className={`${textLink} mt-4 text-white`}>See the project <Icon /></button>
        </div>
        <div className="min-w-0">
          {step.art && <button type="button" onClick={onOpen} aria-label={`Open BarberzHub case study: ${step.name}`} className="hidden w-full text-left md:block">
            <Image key={step.art} file={step.art} alt="" className="block h-auto w-full animate-arrive object-contain" />
          </button>}
          <figure className={step.art ? 'md:hidden' : ''}>
            <div className="mx-auto w-full max-w-[185px]"><PhoneFrame key={shot.file} shot={shot} /></div>
            <figcaption className="mt-3 text-center text-sm">BarberzHub / {shot.alt}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
}

function About() {
  const roles = [
    ['DivineeSoft Technologies', 'Product engineering across mobile, web, and SaaS.'],
    ['Sovanza', 'FlutterFlow development and voice AI integrations.'],
    ["Devsinn’s Technologies", 'Mobile development and API integration.'],
  ]
  return <section id="about" tabIndex={-1} className="border-y border-rule bg-[#efefe9] py-16 sm:py-23">
    <div className={`${wrap} grid gap-8 md:grid-cols-[.7fr_1.3fr] lg:gap-18`}>
      <figure className="relative w-full max-w-[285px] md:order-first md:col-start-1 md:row-start-1 md:max-w-[390px]">
        <div className="aspect-[750/1003] bg-[#606260]">
          <Image file="zeeshan" alt="Zeeshan Malik in a suit" className="size-full object-contain grayscale" />
        </div>
        <figcaption className={`${mono} mt-3 border-t border-rule pt-3 text-copy`}>Zeeshan Malik / Lahore, Pakistan</figcaption>
      </figure>
      <div className="md:col-start-2 md:row-start-1">
        <Label className="text-cobalt">05 / About me</Label>
        <h2 className="mt-4 text-[clamp(2.7rem,5.55vw,5.35rem)] leading-[.94] font-extrabold tracking-[-.075em]">Good software starts with <em className="font-serif font-normal text-cobalt">understanding the problem.</em></h2>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-copy">I'm Zeeshan Malik, an independent software engineer in Lahore working with clients worldwide. I've built mobile apps, full-stack platforms, backend systems, and AI-powered tools. I like getting close to how a business actually works before deciding what the software should do.</p>
        <h3 className="mt-6 mb-2 text-sm font-extrabold">Selected experience</h3>
        <ul className="border-t border-rule">
          {roles.map(([name, role]) => <li key={name} className="grid gap-0.5 border-b border-rule py-3 text-sm sm:grid-cols-[minmax(0,.8fr)_1.2fr] sm:gap-4"><strong>{name}</strong><span className="text-copy">{role}</span></li>)}
        </ul>
      </div>
    </div>
  </section>
}

function Contact() {
  const [prepared, setPrepared] = useState(false)
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Project inquiry${data.get('business') ? `: ${data.get('business')}` : ''}`
    const body = `Hi Zeeshan,\n\n${data.get('description')}\n\nProject or business: ${data.get('business') || 'Not specified'}\nLooking to build: ${data.get('type')}\n\n${data.get('name')}\n${data.get('email')}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setPrepared(true)
  }
  const input = 'min-h-12 w-full rounded-sm border border-[#686a64] bg-[#202121] px-3 text-sm text-white placeholder:text-[#bfbfba]'
  return <section id="contact" tabIndex={-1} className="bg-ink py-16 text-white sm:py-23">
    <div className={`${wrap} grid gap-9 lg:grid-cols-[1fr_.94fr] lg:gap-16`}>
      <div>
        <Label className="text-lime">06 / Contact</Label>
        <h2 className="mt-4 text-[clamp(3.1rem,6.8vw,6.6rem)] leading-[.9] font-extrabold tracking-[-.08em]">Have something in mind? <em className="block font-serif font-normal text-lime">Let's build it.</em></h2>
        <p className="mt-5 max-w-[44ch] leading-relaxed text-[#d0d1cc]">Tell me what you're working on. Whether it's a new product or an existing application, let's talk about what you need and where I can help.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={consultation} target="_blank" rel="noreferrer" className={`${button} bg-lime text-ink hover:bg-white`}>Request a consultation <Icon /></a>
          <a href={whatsapp} target="_blank" rel="noreferrer" className={`${button} border border-[#686a64] hover:border-lime hover:text-lime`}>Discuss on WhatsApp <Icon /></a>
        </div>
        <p className="mt-2 text-sm text-[#d0d1cc]">Consultation times are arranged on WhatsApp.</p>
      </div>
      <form onSubmit={compose} className="grid content-start gap-4 border-t border-[#686a64] pt-5">
        <h3 className="text-xl font-extrabold">Tell me about your project</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold">Name<input required name="name" autoComplete="name" className={input} /></label>
          <label className="grid gap-2 text-sm font-bold">Email<input required name="email" type="email" autoComplete="email" className={input} /></label>
        </div>
        <label className="grid gap-2 text-sm font-bold">Project or business name <input name="business" autoComplete="organization" placeholder="Optional" className={input} /></label>
        <label className="grid gap-2 text-sm font-bold">What are you looking to build?
          <select required name="type" defaultValue="" className={input}><option value="" disabled>Choose a project type</option>{['Mobile app', 'Web application or SaaS', 'Backend or API', 'AI-powered product', 'Something else'].map(type => <option key={type}>{type}</option>)}</select>
        </label>
        <label className="grid gap-2 text-sm font-bold">Project description<textarea required rows={4} name="description" placeholder="What problem are you trying to solve?" className={`${input} resize-y py-3`} /></label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={`${button} bg-white text-ink hover:bg-lime`}>Open email draft <Icon /></button>
          <p className="text-sm text-[#d0d1cc]" role="status">{prepared ? 'Send the draft from your email app to submit your inquiry.' : 'This opens your email app. Nothing is stored here.'}</p>
        </div>
      </form>
    </div>
  </section>
}

function Footer() {
  return <footer className="border-t border-[#444540] bg-ink text-white">
    <div className={`${wrap} py-8`}>
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-5">
        <div><p className="text-xl font-extrabold tracking-[-.04em]">Zeeshan Malik</p><p className="mt-1 text-sm text-[#d0d1cc]">Independent Software Engineer · Lahore, Pakistan</p><p className="mt-1 text-sm text-[#d0d1cc]">Available worldwide</p></div>
        <div className="flex flex-wrap items-center gap-x-5 text-sm">
          <a className={textLink} href={`mailto:${email}`}>Email <Icon /></a>
          {socials.map(([label, link]) => <a key={label} className={textLink} href={link} target="_blank" rel="noreferrer">{label} <Icon /></a>)}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 border-t border-[#444540] pt-3 text-sm text-[#d0d1cc]">
        <p>© {new Date().getFullYear()} Zeeshan Malik</p>
        <nav className="flex flex-wrap gap-x-4" aria-label="Footer">{navigation.map(([label, href]) => <a className="inline-flex min-h-11 items-center hover:text-lime" href={href} key={href}>{label}</a>)}</nav>
      </div>
    </div>
  </footer>
}

export default function App() {
  const [project, setProject] = useState<number | null>(null)
  return <>
    <a className="sr-only z-50 bg-paper p-4 focus:not-sr-only focus:fixed focus:top-2 focus:left-2" href="#home">Skip to content</a>
    <Header />
    <main>
      <Hero />
      <Work onOpen={setProject} />
      <Services />
      <Capabilities />
      <Process onOpen={() => setProject(0)} />
      <About />
      <Contact />
    </main>
    <Footer />
    {project !== null && <CaseStudy key={project} project={projects[project]} index={project} onClose={() => setProject(null)} />}
  </>
}
