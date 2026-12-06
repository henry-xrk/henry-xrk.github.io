import { motion } from "motion/react"
import { about, education } from "../data/portfolio"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { cx } from "../lib/cx"

const ease = [0.22, 1, 0.36, 1] as const

export function About() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)")

  return (
    <section id="about" className="about">
      <motion.div
        className="wrap"
        initial={reduced ? false : { y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 0.45, ease }}
      >
        <p className="eyebrow">About</p>
        <h2>{about.heading}</h2>
        <div className={cx("about-intro", about.photo && "has-photo")}>
          {about.photo ? (
            <img
              className="about-photo"
              src={about.photo.src}
              width={about.photo.width}
              height={about.photo.height}
              alt={about.photo.alt}
              loading="lazy"
              decoding="async"
            />
          ) : null}
          <div className="about-text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="education-list">
              {education.map((item) => (
                <li key={item.school}>
                  <span>{item.credential}</span>
                  <span>
                    {item.school} · {item.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
