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
              <a href="#project" className="nav__link mono-label">
                {t.nav.project}
              </a>
              <a href="#studio" className="nav__link mono-label">
                {t.nav.studio}
              </a>
              <a href="#contact" className="nav__link mono-label">
                {t.nav.contact}
              </a>
            </nav>

            <button
              type="button"
              onClick={toggleLang}
              className="lang-toggle mono-label"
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
              <p className="hero__eyebrow mono-label">
                <span className="hero__dot" aria-hidden="true" />
                {t.hero.eyebrow}
              </p>
              <h1 className="hero__title">{studioConfig.studioName}</h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <div className="hero__actions">
                <a href="#project" className="btn-primary">
                  {t.hero.primaryCta}
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="#contact" className="link-quiet">
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            <figure className="hero__mark">
              <img
                src="./logo.png"
                alt={t.hero.logoAlt}
                className="hero__logo"
                width="665"
                height="596"
              />
              <figcaption className="hero__caption mono-label">{t.hero.logoCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="project" id="project" aria-labelledby="project-title">
          <div className="container">
            <div className="project__index-bar mono-label">
              <span>{t.project.index}</span>
              <span className="project__tag">{t.project.tag}</span>
            </div>

            <div className="project__grid">
              <div>
                <p className="project__working-label mono-label">{t.project.workingLabel}</p>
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
                      <dt className="ledger__label mono-label">{row.label}</dt>
                      <dd className="ledger__value">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <WoodcutPlate
                imageSrc={studioConfig.projectImage}
                imageAlt={t.project.imageAlt}
                caption={t.project.plateCaption}
              />
            </div>
          </div>
        </section>

        <section className="studio" id="studio" aria-labelledby="studio-heading">
          <div className="container">
            <div className="studio__top">
              <p className="studio__index mono-label">{t.studio.index}</p>
              <div>
                <h2 className="studio__heading" id="studio-heading">
                  {t.studio.heading}
                </h2>
                <div className="studio__copy">
                  {t.studio.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <ul className="notes">
              {t.studio.notes.map((note) => (
                <li key={note.numeral}>
                  <span className="note__numeral">{note.numeral}</span>
                  <h3 className="note__title">{note.title}</h3>
                  <p className="note__body">{note.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="container">
          <div className="contact__grid">
            <div>
              <p className="contact__index mono-label">{t.contact.index}</p>
              <h2 className="contact__heading">{t.contact.heading}</h2>
              <p className="contact__body">{t.contact.body}</p>
            </div>

            <ul className="links-list">
              {studioConfig.links.map((item) => {
                const isExternal = item.href.startsWith('http')
                return (
                  <li className="links-list__row" key={item.label}>
                    <a
                      href={item.href}
                      className="links-list__link"
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                    >
                      <span className="links-list__label mono-label">{item.label}</span>
                      <span className="links-list__handle">{item.handle}</span>
                      <span className="links-list__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="colophon mono-label">
            <span>{t.contact.colophonLeft}</span>
            <span>{t.contact.colophonRight}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
