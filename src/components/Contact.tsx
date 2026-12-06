import { contact, profile, visibleContactLinks } from "../data/portfolio"

export function Contact() {
  const links = visibleContactLinks()

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>{contact.heading}</h2>
        <p className="contact-lede">{contact.lede}</p>
        <ul className="contact-links">
          {links.map((link) => (
            <li key={link.label}>
              <a
                className={link.label === "Email" || link.label === "Résumé" ? "button button-primary" : "button"}
                href={link.href}
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noreferrer noopener" })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="footer-meta">
          {profile.name}
          <span aria-hidden="true"> · </span>
          {profile.location}
        </p>
      </div>
    </section>
  )
}
