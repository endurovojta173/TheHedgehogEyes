export type Lang = 'en' | 'cs'

export interface StudioLink {
  label: string
  handle: string
  href: string
  note?: Record<Lang, string>
}

export const studioConfig = {
  studioName: 'The Hedgehog Eyes',
  /**
   * When you have a real screenshot or key art, place it in `public/`
   * (e.g. `public/key-art.jpg`) and set this to `'./key-art.jpg'`.
   */
  projectImage: null as string | null,
  year: 2026,
  links: [
    {
      label: 'Email',
      handle: 'vojtechbrenek173@gmail.com',
      href: 'mailto:vojtechbrenek173@gmail.com',
      note: {
        en: 'Direct inquiries',
        cs: 'Přímý kontakt',
      },
    },
  ] satisfies StudioLink[],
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
    eyebrow: string
    lead: string
    primaryCta: string
    secondaryCta: string
    logoAlt: string
  }
  project: {
    index: string
    tag: string
    workingLabel: string
    title: string
    paragraphs: string[]
    specs: SpecRow[]
    plateCaption: string
    imageAlt: string
  }
  contact: {
    index: string
    heading: string
    body: string
    colophonLeft: string
    colophonRight: string
  }
}

export const copy: Record<Lang, SiteCopy> = {
  en: {
    metaTitle: 'The Hedgehog Eyes — Independent Game Studio',
    metaDescription:
      'The Hedgehog Eyes is a solo indie game studio based in Czechia, currently developing Project grey — a Slavic dark fantasy game.',
    nav: {
      project: 'Project',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Independent Game Studio · Czechia',
      lead: 'A one-person studio based in Czechia. Currently building a dark fantasy game rooted in damp woods, weathered timber, and older Slavic folklore.',
      primaryCta: 'Current project',
      secondaryCta: 'Get in touch',
      logoAlt: 'The Hedgehog Eyes studio logo — black angular spikes, wide eyes, and a red nose',
    },
    project: {
      index: '01 / IN DEVELOPMENT',
      tag: 'PRE-PRODUCTION',
      workingLabel: 'Working title',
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
      plateCaption: 'PLATE I — VISUALS IN PROGRESS',
      imageAlt: 'Preview artwork for Project grey',
    },
    contact: {
      index: '02 / CONTACT',
      heading: 'Get in touch.',
      body: 'For questions, feedback, or just to say hello, write directly by email.',
      colophonLeft: `© ${studioConfig.year} The Hedgehog Eyes`,
      colophonRight: 'Made in Czechia · Static site',
    },
  },
  cs: {
    metaTitle: 'The Hedgehog Eyes — Nezávislé herní studio',
    metaDescription:
      'The Hedgehog Eyes je solo herní studio z Česka. Momentálně pracuje na Project grey — slovanské dark fantasy hře.',
    nav: {
      project: 'Projekt',
      contact: 'Kontakt',
    },
    hero: {
      eyebrow: 'Nezávislé herní studio · Česko',
      lead: 'Solo vývojářské studio z Česka. Momentálně pracuji na dark fantasy hře postavené na vlhkých lesích, starém dřevě a syrovém slovanském folklóru.',
      primaryCta: 'Aktuální projekt',
      secondaryCta: 'Napsat zprávu',
      logoAlt: 'Logo studia The Hedgehog Eyes — černé špičaté bodliny, velké oči a červený nos',
    },
    project: {
      index: '01 / VE VÝVOJI',
      tag: 'PRE-PRODUKCE',
      workingLabel: 'Pracovní název',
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
      plateCaption: 'DESKA I — VIZUÁL VE VÝVOJI',
      imageAlt: 'Ukázka připravované hry Project grey',
    },
    contact: {
      index: '02 / KONTAKT',
      heading: 'Ozvi se.',
      body: 'Pro dotazy, zpětnou vazbu nebo jen pozdrav napiš přímo na e-mail.',
      colophonLeft: `© ${studioConfig.year} The Hedgehog Eyes`,
      colophonRight: 'Vytvořeno v Česku · Statický web',
    },
  },
}
