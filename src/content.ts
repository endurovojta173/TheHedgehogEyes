export type Lang = 'en' | 'cs'

export const studioConfig = {
  studioName: 'The Hedgehog Eyes',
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
      'The Hedgehog Eyes is a solo indie game studio based in Czechia, currently developing Project grey — a Slavic dark fantasy game built in Godot.',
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
        'Set away from gilded castles and spotless heroes. The world draws from damp central European forests, forgotten boundary stones, cold iron, and older Slavic folklore.',
        'I am developing the game in Godot and taking strong inspiration from the style of Gothic and Divinity — a harsher, grounded world with room for player freedom.',
        'At the moment the game is 2.5D, though it is still early and that may yet be reworked as development moves forward.',
      ],
      specs: [
        { label: 'Status', value: 'Early development' },
        { label: 'Engine', value: 'Godot' },
        { label: 'View', value: '2.5D (for now)' },
        { label: 'Genre', value: 'Dark fantasy' },
        { label: 'Setting', value: 'Slavic folklore' },
        { label: 'Team', value: 'Solo developer' },
        { label: 'Platforms', value: 'Windows/Mac/Linux' },
      ],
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
      'The Hedgehog Eyes je solo herní studio z Česka. Momentálně pracuje na Project grey — slovanské dark fantasy hře v Godotu.',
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
        'Daleko od pozlacených hradů a čistých hrdinů. Svět vychází z tichého neklidu středoevropských lesů, zapomenutých hraničních kamenů, chladného železa a syrového slovanského folklóru.',
        'Hru vyvíjím v Godotu a hodně se chci inspirovat stylem sérií Gothic a Divinity — drsnějším, uvěřitelným světem a svobodou pro hráče.',
        'Momentálně je hra 2.5D, ale vývoj je na začátku a možná se bude ještě předělávat.',
      ],
      specs: [
        { label: 'Stav', value: 'Raný vývoj' },
        { label: 'Engine', value: 'Godot' },
        { label: 'Zpracování', value: '2.5D (zatím)' },
        { label: 'Žánr', value: 'Dark fantasy' },
        { label: 'Prostředí', value: 'Slovanský folklór' },
        { label: 'Tým', value: 'Solo vývojář' },
        { label: 'Platformy', value: 'Windows/Mac/Linux' },
      ],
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
