import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Portre Coffee — Özenle hazırlanan kahve',
  description:
    'Özenle seçilmiş kahve çekirdekleri, sabırla demlenen kahve ve size ait bir an.',
};

const coffees = [
  {
    name: 'Evin espressosu',
    kind: 'Espresso',
    description: 'Dengeli, çikolata notalı ve hafif tatlı bir espresso.',
    note: 'Yoğun · dengeli · 30 ml',
    art: 'espresso',
  },
  {
    name: 'Yumuşak latte',
    kind: 'Sütlü kahve',
    description: 'Özenle hazırladığımız espresso, ipeksi süt köpüğüyle buluşuyor.',
    note: 'Yumuşak · keyifli · 240 ml',
    art: 'latte',
  },
  {
    name: 'Yavaş demleme',
    kind: 'Filtre kahve',
    description: 'Kahvenin kendine özgü aromalarını ortaya çıkaran berrak bir fincan.',
    note: 'Canlı · narin · 300 ml',
    art: 'pour-over',
  },
];

export default function TurkishHome() {
  return (
    <div lang="tr">
      <header className="site-header">
        <a className="brand-link" href="#home" aria-label="Portre Coffee ana sayfa">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>Portre Coffee</span>
        </a>
        <nav className="nav-pills" aria-label="Ana gezinme">
          <a className="nav-pill" href="#craft">
            Kahvemiz
          </a>
          <a className="nav-pill" href="#menu">
            Menü
          </a>
          <a className="nav-pill" href="#visit">
            Deneyim
          </a>
        </nav>
        <div className="header-actions">
          <Link className="language-switch" href="/" hrefLang="en" lang="en">
            EN
          </Link>
          <a className="pill-btn is-primary" href="#menu">
            Kahveni seç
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
              Her fincanda biraz daha özen
            </span>
            <h1 className="hero-title">
              Kahve, özenle
              <br />
              hazırlanır.
            </h1>
            <p className="hero-subtitle">
              Özenle seçilmiş çekirdekler, sabırla demlenen kahve ve yalnızca
              size ait bir an.
            </p>
            <div className="hero-cta-row">
              <a className="pill-btn is-primary" href="#menu">
                Menüyü keşfet <span aria-hidden="true">↗</span>
              </a>
              <a className="pill-btn" href="#craft">
                Farkımızı keşfet
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" />
              Aradaki anlar için hazırlandı
            </div>
          </div>
          <a className="scroll-cue" href="#craft">
            Keşfetmek için kaydır <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="section-shell" id="craft">
          <div className="section-kicker">Portre yaklaşımı</div>
          <h2 className="section-heading">
            İyi kahve,
            <br />
            küçük şeylerin toplamıdır.
          </h2>
          <p className="section-lead">
            En iyi fincanın karmaşık olması gerekmez. İyi malzemeler, özenli bir
            hazırlık ve keyfini çıkarmak için küçük bir an yeter.
          </p>
          <div className="craft-grid">
            <article className="craft-card">
              <span className="craft-number">01</span>
              <span className="craft-icon" aria-hidden="true">
                ◌
              </span>
              <h3>Hikâyesi olan çekirdekler</h3>
              <p>
                Kahvenin kendine özgü karakterini yansıtan çekirdekleri seçiyor,
                özenle kavuruyoruz.
              </p>
            </article>
            <article className="craft-card">
              <span className="craft-number">02</span>
              <span className="craft-icon" aria-hidden="true">
                ≋
              </span>
              <h3>Her fincanda özen</h3>
              <p>
                Taze öğütme, dengeli tarifler ve tam kıvamında bir kahve için
                gereken zamanı ayırıyoruz.
              </p>
            </article>
            <article className="craft-card">
              <span className="craft-number">03</span>
              <span className="craft-icon" aria-hidden="true">
                ☼
              </span>
              <h3>Kendinize ait bir an</h3>
              <p>
                İster güne başlarken ister gün ortasında, küçük bir kahve
                molasını özel kılın.
              </p>
            </article>
          </div>
        </section>

        <section className="section-shell menu-section" id="menu">
          <div className="section-kicker">Sevilenlerden birkaçını seçtik</div>
          <h2 className="section-heading">Canınız ne istiyorsa oradan başlayın.</h2>
          <p className="section-lead">
            Başlangıç için küçük bir seçki. O gün hangi kahveyi demlediğimizi
            sormayı unutmayın.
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
          <div className="section-kicker">Bir yudum yavaşlayın</div>
          <div className="visit-card">
            <div>
              <h2 className="section-heading">
                Sıradaki güzel kahveniz burada başlıyor.
              </h2>
              <p className="section-lead visit-lead">
                Her zamanki favorinizi seçin ya da yeni bir lezzet deneyin.
                Kahvenizi nasıl seviyorsanız, Portre&apos;de size göre bir fincan
                var.
              </p>
              <div className="visit-links">
                <a className="pill-btn is-primary" href="#menu">
                  Menüye göz at <span aria-hidden="true">↗</span>
                </a>
                <a className="pill-btn" href="#home">
                  Başa dön ↑
                </a>
              </div>
            </div>
            <div className="visit-aside">
              <span className="visit-aside-mark" aria-hidden="true">
                P.
              </span>
              <p>Kendinize ait bir ana yer açın.</p>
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
        <span>Güzel kahve. Acele etmeyin.</span>
        <a className="footer-top" href="#home">
          Başa dön ↑
        </a>
      </footer>
    </div>
  );
}
