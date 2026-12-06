import { useEffect, useId, useRef, useState } from "react"
import type { MouseEvent } from "react"
import type { Project } from "../data/portfolio"
import { charts } from "../data/showdown"
import { ChartFigure } from "./ChartFigure"
import { CompanyLink, ExternalLink } from "./CompanyLink"
import { ContractPipeline, ProjectSketch } from "./sketches"

type Props = {
  project: Project
  onClose: () => void
}

export function CaseStudyDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const onCloseRef = useRef(onClose)
  const [compact, setCompact] = useState(false)
  const showDemo = project.visual === "contract" || project.visual === "admin"

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    let ignoreClose = false
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    setCompact(false)
    dialog.focus({ preventScroll: true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleClose = () => {
      if (!ignoreClose) onCloseRef.current()
    }
    dialog.addEventListener("close", handleClose)

    return () => {
      ignoreClose = true
      dialog.removeEventListener("close", handleClose)
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [project.id])

  useEffect(() => {
    const dialog = dialogRef.current
    const title = titleRef.current
    if (!dialog || !title) return
    const update = () => {
      const titleTop = title.getBoundingClientRect().top
      const dialogTop = dialog.getBoundingClientRect().top
      setCompact(titleTop < dialogTop - 4)
    }
    update()
    dialog.addEventListener("scroll", update, { passive: true })
    return () => dialog.removeEventListener("scroll", update)
  }, [project.id])

  function requestClose() {
    onCloseRef.current()
  }

  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom
    if (!inside) requestClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      tabIndex={-1}
      aria-labelledby={titleId}
      onClick={onDialogClick}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        requestClose()
      }}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
    >
      <div className={compact ? "dialog-compact is-on" : "dialog-compact"}>
        <p>{project.shortTitle}</p>
        <button type="button" className="dialog-close" onClick={requestClose}>
          Close
        </button>
      </div>
      <div className="dialog-top">
        <div>
          <p className="case-type">{project.type}</p>
          <h2 id={titleId} ref={titleRef}>
            {project.title}
          </h2>
        </div>
        <button type="button" className="dialog-close" onClick={requestClose}>
          Close
        </button>
      </div>

      <div className="dialog-prose">
        <p className="dialog-overview">{project.opening}</p>
        {project.evidence ? (
          <dl className="evidence">
            {project.evidence.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                {item.value ? <p className="evidence-value">{item.value}</p> : null}
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <dl className="dialog-facts">
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{project.tags.join(", ")}</dd>
            </div>
          </dl>
        )}
        {project.companyUrl || project.repoUrl ? (
          <div className="dialog-aside">
            {project.companyUrl ? <CompanyLink href={project.companyUrl} /> : null}
            {project.repoUrl ? <ExternalLink href={project.repoUrl} label="GitHub" /> : null}
          </div>
        ) : null}
      </div>

      {project.sections.map((section) => (
        <section key={section.heading} className="dialog-section">
          <h3>{section.heading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}

      {project.findings ? (
        <section className="dialog-section">
          <h3>The team’s charts</h3>
          <ol className="finding-list">
            {project.findings.map((item) => (
              <li key={item.id}>
                <ChartFigure
                  title={item.title}
                  chart={charts[item.chart]}
                  caption={item.caption}
                  detail={item.detail}
                />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {project.screens ? (
        <section className="dialog-section">
          <h3>Screens from the prototype</h3>
          <ol className="finding-list">
            {project.screens.map((screen) => (
              <li key={screen.title}>
                <ChartFigure
                  title={screen.title}
                  chart={screen.chart}
                  caption={screen.note}
                  openLabel="View full screen"
                />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {showDemo ? (
        <section className="dialog-section dialog-visual">
          <h3>{project.visual === "contract" ? "Walkthrough with synthetic data" : "How the path fits together"}</h3>
          {project.demoNote ? <p>{project.demoNote}</p> : null}
          <ProjectSketch visual={project.visual} />
        </section>
      ) : null}

      <details className="dialog-details">
        <summary>Technical details</summary>
        <p>{project.technical}</p>
        {project.visual === "contract" ? <ContractPipeline /> : null}
      </details>
    </dialog>
  )
}
