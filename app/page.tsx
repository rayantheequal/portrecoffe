import Link from 'next/link';

const coffees = [
  {
    name: 'House espresso',
    kind: 'Espresso',
    description: 'A rounded, chocolatey shot with a gentle sweetness.',
    note: 'Rich · balanced · 30 ml',
    art: 'espresso',
  },
  {
    name: 'Velvet latte',
    kind: 'Milk coffee',
    description: 'Our house espresso softened with silky steamed milk.',
    note: 'Smooth · comforting · 240 ml',
    art: 'latte',
  },
  {
    name: 'Slow bloom',
    kind: 'Pour over',
    description: 'A clean, aromatic cup brewed slowly to bring out its character.',
    note: 'Bright · delicate · 300 ml',
    art: 'pour-over',
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand-link" href="#home" aria-label="Portre Coffee home">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>Portre Coffee</span>
        </a>
        <nav className="nav-pills" aria-label="Main navigation">
          <a className="nav-pill" href="#craft">
            Our craft
          </a>
          <a className="nav-pill" href="#menu">
            Menu
          </a>
          <a className="nav-pill" href="#visit">
            The experience
          </a>
        </nav>
        <div className="header-actions">
          <Link className="language-switch" href="/tr" hrefLang="tr" lang="tr">
            TR
          </Link>
          <a className="pill-btn is-primary" href="#menu">
            Find your cup
          </a>
        </div>
      </header>

      <main id="home">
        <section className="hero-stage">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-cup" aria-hidden="true">
            <span className="cup-steam cup-steam-one" />
            <span className="cup-steam cup-steam-two" />
            <span className="cup-steam cup-steam-three" />
            <span className="cup-bowl">
              <span className="cup-coffee" />
            </span>
            <span className="cup-handle" />
            <span className="cup-saucer" />
          </div>
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              A little more care in every cup
            </span>
            <h1 className="hero-title">
              Coffee, crafted
              <br />
              with intention.
            </h1>
            <p className="hero-subtitle">
              Thoughtfully sourced beans, a patient brew, and a moment that is
              entirely yours.
            </p>
            <div className="hero-cta-row">
              <a className="pill-btn is-primary" href="#menu">
                Explore the menu <span aria-hidden="true">↗</span>
              </a>
              <a className="pill-btn" href="#craft">
                What makes it special
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" />
              Made for the moments in between
            </div>
          </div>
          <a className="scroll-cue" href="#craft">
            Scroll to discover <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="section-shell" id="craft">
          <div className="section-kicker">The Portre approach</div>
          <h2 className="section-heading">
            Good coffee is a
            <br />
            collection of small things.
          </h2>
          <p className="section-lead">
            We believe the best cup does not need to be complicated. It just
            needs good ingredients, a thoughtful process, and room to enjoy it.
          </p>
          <div className="craft-grid">
            <article className="craft-card">
              <span className="craft-number">01</span>
              <span className="craft-icon" aria-hidden="true">
                ◌
              </span>
              <h3>Beans with a story</h3>
              <p>
                We look for expressive coffees and roast them to let their
                natural character shine.
              </p>
            </article>
            <article className="craft-card">
              <span className="craft-number">02</span>
              <span className="craft-icon" aria-hidden="true">
                ≋
              </span>
              <h3>Made with care</h3>
              <p>
                Small details matter: fresh grinding, balanced recipes, and
                taking the time to get it right.
              </p>
            </article>
            <article className="craft-card">
              <span className="craft-number">03</span>
              <span className="craft-icon" aria-hidden="true">
                ☼
              </span>
              <h3>A moment to yourself</h3>
              <p>
                Make a familiar ritual feel special, whether it is your first
                cup or your afternoon reset.
              </p>
            </article>
          </div>
        </section>

        <section className="section-shell menu-section" id="menu">
          <div className="section-kicker">A few favorites</div>
          <h2 className="section-heading">Start with what sounds good.</h2>
          <p className="section-lead">
            A small selection to help you find your way in. Ask us about the
            coffee we are brewing today.
          </p>
          <div className="menu-grid">
            {coffees.map((coffee) => (
              <article className="menu-card" key={coffee.name}>
                <div
                  className={`drink-art drink-art-${coffee.art}`}
                  aria-hidden="true"
                >
                  <span className="drink-orbit" />
                  <span className="drink-cup">
                    <span className="drink-liquid" />
                  </span>
                  <span className="drink-shadow" />
                </div>
                <div className="menu-card-body">
                  <span className="menu-card-cat">{coffee.kind}</span>
                  <h3 className="menu-card-title">{coffee.name}</h3>
                  <p className="menu-card-desc">{coffee.description}</p>
                  <p className="menu-card-benefit">{coffee.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell" id="visit">
          <div className="section-kicker">Take a slower sip</div>
          <div className="visit-card">
            <div>
              <h2 className="section-heading">Your next good cup starts here.</h2>
              <p className="section-lead visit-lead">
                Pick a familiar favorite or let curiosity choose. However you
                take your coffee, there is a place for you at Portre.
              </p>
              <div className="visit-links">
                <a className="pill-btn is-primary" href="#menu">
                  Browse the menu <span aria-hidden="true">↗</span>
                </a>
                <a className="pill-btn" href="#home">
                  Back to top ↑
                </a>
              </div>
            </div>
            <div className="visit-aside">
              <span className="visit-aside-mark" aria-hidden="true">
                P.
              </span>
              <p>Make room for a moment that is yours.</p>
              <span className="visit-aside-caption">PORTRE COFFEE</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand-link" href="#home">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>Portre Coffee</span>
        </a>
        <span>Good coffee. Take your time.</span>
        <a className="footer-top" href="#home">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
