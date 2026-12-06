import { useEffect, useRef, useState } from "react"
import type { MouseEvent } from "react"
import { projects } from "../data/portfolio"
import type { Project } from "../data/portfolio"
import { charts } from "../data/showdown"
import { caseHash, caseIdFromHash } from "../lib/caseHash"
import { CaseStudyDialog } from "./CaseStudyDialog"
import { AdminMonitor } from "./sketches"

export function ProjectShowcase() {
  const [activeId, setActiveId] = useState<string | null>(() => caseIdFromHash())
  const triggers = useRef(new Map<string, HTMLAnchorElement>())
  const pendingFocus = useRef<string | null>(null)
  const closing = useRef(false)
  const active = projects.find((project) => project.id === activeId) ?? null
  const featured = projects.filter((project) => project.featured)
  const other = projects.filter((project) => !project.featured)
  const [lead, ...paired] = featured

  useEffect(() => {
    const sync = () => setActiveId(caseIdFromHash())
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [])

  useEffect(() => {
    const base = "Rongkai Xu — Business Intelligence Analyst"
    document.title = active ? `${active.title} — Rongkai Xu` : base
  }, [active])

  useEffect(() => {
    closing.current = false
  }, [activeId])

  useEffect(() => {
    if (activeId !== null || !pendingFocus.current) return
    const id = pendingFocus.current
    pendingFocus.current = null
    triggers.current.get(id)?.focus({ preventScroll: true })
  }, [activeId])

  function openCase(id: string) {
    const next = caseHash(id)
    if (window.location.hash === next) {
      setActiveId(id)
      return
    }
    window.history.pushState({ caseId: id }, "", next)
    setActiveId(id)
  }

  function closeCase() {
    if (closing.current) return
    closing.current = true
    const state = window.history.state as { caseId?: string } | null
    if (state?.caseId) {
      pendingFocus.current = activeId
      window.history.back()
      return
    }
    pendingFocus.current = activeId
    const next = `${window.location.pathname}${window.location.search}#work`
    window.history.replaceState(null, "", next)
    setActiveId(null)
  }

  function onCaseClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    openCase(id)
  }

  function bindTrigger(id: string) {
    return (node: HTMLAnchorElement | null) => {
      if (node) triggers.current.set(id, node)
      else triggers.current.delete(id)
    }
  }

  return (
    <section id="work" className="work">
      <div className="wrap">
        <h2 className="work-title">Selected work</h2>
        {lead ? (
          <CaseCard project={lead} variant="flagship" onOpen={onCaseClick} setTrigger={bindTrigger(lead.id)} />
        ) : null}
        <div className="work-pair">
          {paired.map((project) => (
            <CaseCard
              key={project.id}
              project={project}
              variant="visual"
              onOpen={onCaseClick}
              setTrigger={bindTrigger(project.id)}
            />
          ))}
        </div>
        <div className="other-work">
          <h2>Other work</h2>
          <div className="case-list">
            {other.map((project) => (
              <CaseCard
                key={project.id}
                project={project}
                variant="other"
                onOpen={onCaseClick}
                setTrigger={bindTrigger(project.id)}
              />
            ))}
          </div>
        </div>
      </div>
      {active ? <CaseStudyDialog project={active} onClose={closeCase} /> : null}
    </section>
  )
}

function CaseCard({
  project,
  variant,
  onOpen,
  setTrigger,
}: {
  project: Project
  variant: "flagship" | "visual" | "other"
  onOpen: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
  setTrigger: (node: HTMLAnchorElement | null) => void
}) {
  const heading = project.id === "scu-showdown" ? "SCU Analytics Showdown" : project.title

  return (
    <article className={`case case-${variant}`}>
      <a
        className="case-entry"
        href={caseHash(project.id)}
        aria-label={`View case: ${project.title}`}
        ref={setTrigger}
        onClick={(event) => onOpen(event, project.id)}
      >
        {variant === "visual" ? <CardVisual project={project} /> : null}
        <span className="case-copy">
          <span className="case-type">{project.type}</span>
          <h3>
            {heading}
            {project.id === "scu-showdown" ? <span className="case-award">Second place</span> : null}
          </h3>
          <span className="case-summary">{project.summary}</span>
          {project.result ? <span className="case-result">{project.result}</span> : null}
        </span>
        <span className="case-open">
          View case
          <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </a>
    </article>
  )
}

function CardVisual({ project }: { project: Project }) {
  if (project.id === "scu-showdown") {
    const chart = charts.villages
    return (
      <div className="card-preview card-chart">
        <img
          src={chart.src}
          width={chart.width}
          height={chart.height}
          alt="Village chart of overdue client counts. The longest bars show where follow-up staff would go."
        />
      </div>
    )
  }
  if (project.id === "admin-portal") {
    return (
      <div className="card-preview card-monitor">
        <AdminMonitor interactive={false} />
      </div>
    )
  }
  return null
}
