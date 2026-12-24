import { useEffect, useState } from 'react'
import { copy, studioConfig, type Lang } from './content'
import { WoodcutPlate } from './components/WoodcutPlate'
import './App.css'

function detectInitialLang(): Lang {
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('cs')) {
    return 'cs'
  }
  return 'en'
}

export function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.metaTitle
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', t.metaDescription)
    }
  }, [lang, t.metaTitle, t.metaDescription])

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'cs' : 'en'))
  }

  return (
    <div className="site" id="top">
      <header className="masthead">
        <div className="container masthead__inner">
          <a href="#top" className="brand" aria-label={studioConfig.studioName}>
            <img src="./logo.png" alt="" className="brand__logo" width="28" height="25" />
            <span className="brand__text">{studioConfig.studioName}</span>
          </a>

          <div className="masthead__right">
            <nav className="nav" aria-label="Primary navigation">
              <a href="#project" className="nav__link">
                {t.nav.project}
              </a>
              <a href="#contact" className="nav__link">
                {t.nav.contact}
              </a>
            </nav>

            <button
              type="button"
              onClick={toggleLang}
              className="lang-toggle"
              aria-label={lang === 'en' ? 'Switch language to Czech' : 'Přepnout jazyk do angličtiny'}
            >
              <span className={lang === 'en' ? 'lang-toggle__opt lang-toggle__opt--active' : 'lang-toggle__opt'}>
                EN
              </span>
              <span className="lang-toggle__sep" aria-hidden="true">
                /
              </span>
              <span className={lang === 'cs' ? 'lang-toggle__opt lang-toggle__opt--active' : 'lang-toggle__opt'}>
                CZ
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <h1 className="hero__title">{studioConfig.studioName}</h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <a href="#project" className="btn-primary">
                {t.hero.primaryCta}
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="hero__mark">
              <img
                src="./logo.png"
                alt={t.hero.logoAlt}
                className="hero__logo"
                width="665"
                height="596"
              />
            </div>
          </div>
        </section>

        <section className="project" id="project" aria-labelledby="project-title">
          <div className="container project__grid">
            <div>
              <h2 className="project__title" id="project-title">
                {t.project.title}
              </h2>
              <div className="project__copy">
                {t.project.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <dl className="ledger">
                {t.project.specs.map((row) => (
                  <div className="ledger__row" key={row.label}>
                    <dt className="ledger__label">{row.label}</dt>
                    <dd className="ledger__value">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <WoodcutPlate imageSrc={studioConfig.projectImage} imageAlt={t.project.imageAlt} />
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="container contact__row">
          <h2 className="sr-only">{t.contact.heading}</h2>

          <div className="contact__groups">
            <div className="contact__group">
              <span className="contact__label">{t.contact.emailLabel}</span>
              <a href={`mailto:${studioConfig.email}`} className="contact__link">
                {studioConfig.email}
              </a>
            </div>

            <div className="contact__group">
              <span className="contact__label">{t.contact.instagramLabel}</span>
              <a
                href={studioConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
              >
                {studioConfig.instagramHandle}
              </a>
              <p className="contact__note">{t.contact.instagramNote}</p>
            </div>
          </div>

          <span className="colophon">{t.contact.colophon}</span>
        </div>
      </footer>
    </div>
  )
}

export default App
