import { experience } from "../data/portfolio"
import { caseHash } from "../lib/caseHash"
import { CompanyLink } from "./CompanyLink"

export function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <p className="eyebrow">Experience</p>
        <h2 id="experience-title">Where the work happened.</h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.org}>
              <p className="timeline-when">{item.when}</p>
              <div>
                <p className="timeline-role">
                  {item.role}
                  <span> · {item.org}</span>
                </p>
                <p className="timeline-place">{item.place}</p>
                <p className="timeline-detail">{item.detail}</p>
                {item.url ? <CompanyLink href={item.url} /> : null}
                {item.caseId ? (
                  <a className="company-link" href={caseHash(item.caseId)}>
                    View case
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
