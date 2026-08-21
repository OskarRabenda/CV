export default function Hero({ profile }) {
  const { name, headline, intro, location, links = [] } = profile

  return (
    <header className="hero">
      <div className="hero__inner">
        {location && <p className="hero__location">{location}</p>}
        <h1 className="hero__name">{name}</h1>
        <p className="hero__headline">{headline}</p>
        {intro && <p className="hero__intro">{intro}</p>}

        {links.length > 0 && (
          <nav className="hero__links" aria-label="Profile links">
            {links.map((link) => (
              <a
                key={link.url}
                className="hero__link"
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <a className="hero__cue" href="#timeline">
          <span>Scroll through the timeline</span>
          <span className="hero__cue-arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </header>
  )
}
