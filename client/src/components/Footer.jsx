export default function Footer({ profile }) {
  const { name, email, links = [] } = profile
  const year = new Date().getFullYear()

  return (
    <footer className="band footer">
      <div className="band__inner footer__inner">
        <p className="footer__prompt">Want to know more? Get in touch.</p>

        {email && (
          <a className="footer__email" href={`mailto:${email}`}>
            {email}
          </a>
        )}

        {links.length > 0 && (
          <nav className="footer__links" aria-label="Profile links">
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer noopener">
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <p className="footer__note">
          © {year} {name}
        </p>
      </div>
    </footer>
  )
}
