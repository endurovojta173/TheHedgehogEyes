export type Lang = 'en' | 'cs'

export const studioConfig = {
  studioName: 'The Hedgehog Eyes',
  /**
   * When you have a real screenshot or key art, place it in `public/`
   * (e.g. `public/key-art.jpg`) and set this to `'./key-art.jpg'`.
   */
  projectImage: null as string | null,
  email: 'vojtechbrenek173@gmail.com',
  instagramHandle: '@the_hedgehogeyes',
  instagramUrl: 'https://www.instagram.com/the_hedgehogeyes/',
  year: 2026,
}

interface SpecRow {
  label: string
  value: string
}

export interface SiteCopy {
  metaTitle: string
  metaDescription: string
  nav: {
    project: string
    contact: string
  }
  hero: {
    lead: string
    primaryCta: string
    logoAlt: string
  }
  project: {
    title: string
    paragraphs: string[]
    specs: SpecRow[]
    imageAlt: string
  }
  contact: {
    heading: string
    emailLabel: string
    instagramLabel: string
    instagramNote: string
    colophon: string
  }
}

export const copy: Record<Lang, SiteCopy> = {
  en: {
    metaTitle: 'The Hedgehog Eyes',
    metaDescription:
      'The Hedgehog Eyes is a solo indie game studio based in Czechia, currently developing Project grey — a Slavic dark fantasy game.',
    nav: {
      project: 'Project',
      contact: 'Contact',
    },
    hero: {
      lead: 'A solo game studio from Czechia. Currently working on a Slavic dark fantasy game.',
      primaryCta: 'Project grey',
      logoAlt: 'The Hedgehog Eyes studio logo — black angular spikes, wide eyes, and a red nose',
    },
    project: {
      title: 'Project grey',
      paragraphs: [
        'Set away from gilded castles and spotless heroes. The world draws from the quiet dread of central European forests, forgotten boundary stones, cold iron, and the folk tales that stayed harsh before they were softened for children.',
        'Development is deliberately slow and unhurried. Right now the focus sits on core atmosphere, world rules, and getting the feel of moving through mud and dusk right before showing more.',
      ],
      specs: [
        { label: 'Status', value: 'Early development' },
        { label: 'Genre', value: 'Dark fantasy' },
        { label: 'Setting', value: 'Slavic folklore' },
        { label: 'Team', value: 'Solo developer' },
        { label: 'Platforms', value: 'Windows/Mac/Linux' },
      ],
      imageAlt: 'Preview artwork for Project grey',
    },
    contact: {
      heading: 'Contact',
      emailLabel: 'Email',
      instagramLabel: 'Instagram',
      instagramNote: "I'll regularly share updates about my projects there.",
      colophon: `© ${studioConfig.year} The Hedgehog Eyes`,
    },
  },
  cs: {
    metaTitle: 'The Hedgehog Eyes',
    metaDescription:
      'The Hedgehog Eyes je solo herní studio z Česka. Momentálně pracuje na Project grey — slovanské dark fantasy hře.',
    nav: {
      project: 'Projekt',
      contact: 'Kontakt',
    },
    hero: {
      lead: 'Solo vývojářské studio z Česka. Momentálně pracuji na slovanské dark fantasy hře.',
      primaryCta: 'Project grey',
      logoAlt: 'Logo studia The Hedgehog Eyes — černé špičaté bodliny, velké oči a červený nos',
    },
    project: {
      title: 'Project grey',
      paragraphs: [
        'Daleko od pozlacených hradů a čistých hrdinů. Svět vychází z tichého neklidu středoevropských lesů, zapomenutých hraničních kamenů, chladného železa a pověstí, které ještě nebyly uhlazené pro děti.',
        'Vývoj jde záměrně pomalým tempem. Momentálně ladím hlavně atmosféru, pravidla světa a samotný pocit z pohybu šerem a blátem — víc ukážu, až to bude stát za to.',
      ],
      specs: [
        { label: 'Stav', value: 'Raný vývoj' },
        { label: 'Žánr', value: 'Dark fantasy' },
        { label: 'Prostředí', value: 'Slovanský folklór' },
        { label: 'Tým', value: 'Solo vývojář' },
        { label: 'Platformy', value: 'Windows/Mac/Linux' },
      ],
      imageAlt: 'Ukázka připravované hry Project grey',
    },
    contact: {
      heading: 'Kontakt',
      emailLabel: 'Email',
      instagramLabel: 'Instagram',
      instagramNote: 'Pravidelně tam budu informovat o svých projektech.',
      colophon: `© ${studioConfig.year} The Hedgehog Eyes`,
    },
  },
}
