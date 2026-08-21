export default function Hero({ profile }) {
  const { name, headline, intro } = profile

  return (
    <header className="hero">
      <div className="hero__inner">
        <h1 className="hero__name">{name}</h1>
        <p className="hero__headline">{headline}</p>
        {intro && <p className="hero__intro">{intro}</p>}
      </div>
    </header>
  )
}
