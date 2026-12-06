import { motion } from "motion/react"
import { contactLinks, profile } from "../data/portfolio"
import { caseHash } from "../lib/caseHash"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { PartnerMatchDemo } from "./sketches"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)")

  function rise(delay: number) {
    if (reduced) {
      return {
        initial: false as const,
        animate: { y: 0 },
        transition: { duration: 0 },
      }
    }
    return {
      initial: { y: 10 },
      animate: { y: 0 },
      transition: { duration: 0.6, delay, ease },
    }
  }

  return (
    <section className="hero" aria-labelledby="profile-name">
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <motion.h1 id="profile-name" {...rise(0.04)}>
            {profile.name}
          </motion.h1>
          <motion.p className="role" {...rise(0.1)}>
            {profile.role}
          </motion.p>
          <motion.p className="headline" {...rise(0.16)}>
            {profile.headline}
          </motion.p>
          <motion.p className="intro intro-full" {...rise(0.22)}>
            {profile.introduction}
          </motion.p>
          <motion.p className="intro intro-short" {...rise(0.22)}>
            {profile.introductionShort}
          </motion.p>
          <motion.div className="actions" {...rise(0.28)}>
            <a className="button button-primary" href="#work">
              View selected work
              <Arrow />
            </a>
            <a className="button" href={contactLinks.resume} target="_blank" rel="noreferrer noopener">
              View résumé
            </a>
          </motion.div>
        </div>
        <div className="hero-stage">
          <PartnerMatchDemo
            aside={
              <a className="button button-primary" href={caseHash("contract-intelligence")}>
                Read the case study
                <Arrow />
              </a>
            }
          />
        </div>
      </div>
    </section>
  )
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
