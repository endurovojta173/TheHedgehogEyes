export type Lang = 'en' | 'cs'

export interface StudioLink {
  label: string
  handle: string
  href: string
  note?: Record<Lang, string>
}

export const studioConfig = {
  studioName: 'the hedgehog eyes',
  /**
   * When you have a real screenshot or key art, place it in `public/`
   * (e.g. `public/key-art.jpg`) and set this to `'./key-art.jpg'`.
   */
  projectImage: null as string | null,
  year: 2026,
  /**
   * Replace the placeholder handles/URLs below with your real links.
   */
  links: [
    {
      label: 'Email',
      handle: 'hello@thehedgehogyes.com',
      href: 'mailto:hello@thehedgehogyes.com',
      note: {
        en: 'Direct inquiries',
        cs: 'Přímý kontakt',
      },
    },
    {
      label: 'GitHub',
      handle: 'github.com/thehedgehogyes',
      href: 'https://github.com/',
      note: {
        en: 'Code & pages',
        cs: 'Kód a repozitáře',
      },
    },
    {
      label: 'itch.io',
      handle: 'thehedgehogyes.itch.io',
      href: 'https://itch.io/',
      note: {
        en: 'Future builds & demos',
        cs: 'Budoucí buildy a dema',
      },
    },
  ] satisfies StudioLink[],
}

interface SpecRow {
  label: string
  value: string
}

interface StudioNote {
  numeral: string
  title: string
  body: string
}

export interface SiteCopy {
  metaTitle: string
  metaDescription: string
  nav: {
    project: string
    studio: string
    contact: string
  }
  hero: {
    eyebrow: string
    lead: string
    primaryCta: string
    secondaryCta: string
    logoAlt: string
    logoCaption: string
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
  studio: {
    index: string
    heading: string
    paragraphs: string[]
    notes: StudioNote[]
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
    metaTitle: 'the hedgehog eyes — Independent Game Studio',
    metaDescription:
      'the hedgehog eyes is a solo indie game studio based in Czechia, currently developing a Slavic dark fantasy game.',
    nav: {
      project: 'Project',
      studio: 'Studio',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Independent Game Studio · Czechia',
      lead: 'A one-person studio based in Czechia. Currently building a dark fantasy game rooted in damp woods, weathered timber, and older Slavic folklore.',
      primaryCta: 'Current project',
      secondaryCta: 'Get in touch',
      logoAlt: 'the hedgehog eyes studio logo — black angular spikes, wide eyes, and a red nose',
      logoCaption: 'FIG. 01 — STUDIO MARK',
    },
    project: {
      index: '01 / IN DEVELOPMENT',
      tag: 'PRE-PRODUCTION',
      workingLabel: 'Working title',
      title: 'Untitled Slavic Dark Fantasy',
      paragraphs: [
        'Set away from gilded castles and spotless heroes. The world draws from the quiet dread of central European forests, forgotten boundary stones, cold iron, and the folk tales that stayed harsh before they were softened for children.',
        'Development is deliberately slow and unhurried. Right now the focus sits on core atmosphere, world rules, and getting the feel of moving through mud and dusk right before showing more.',
      ],
      specs: [
        { label: 'Status', value: 'Early development' },
        { label: 'Genre', value: 'Dark fantasy' },
        { label: 'Setting', value: 'Slavic folklore' },
        { label: 'Team', value: 'Solo developer' },
        { label: 'Platform', value: 'PC (planned)' },
      ],
      plateCaption: 'PLATE I — VISUALS IN PROGRESS',
      imageAlt: 'Preview artwork for the upcoming Slavic dark fantasy game',
    },
    studio: {
      index: '02 / THE STUDIO',
      heading: 'Small by choice, built by one pair of hands.',
      paragraphs: [
        'the hedgehog eyes is a solo label run from Czechia. Without a publisher schedule or a crowded roadmap, the aim is simple: finish one cohesive, honest game that keeps its edges intact.',
        'Keeping everything under one roof means design, code, and direction stay close to each other — slower than a team, but clearer in voice.',
      ],
      notes: [
        {
          numeral: 'I.',
          title: 'Solo craft',
          body: 'One developer handling the work piece by piece, keeping scope small enough to actually finish.',
        },
        {
          numeral: 'II.',
          title: 'Local roots',
          body: 'Drawing from landscapes, language, and old superstition close to home rather than recycled tropes.',
        },
        {
          numeral: 'III.',
          title: 'Quiet progress',
          body: 'No loud announcements or empty hype. Updates will appear here when there is real work worth showing.',
        },
      ],
    },
    contact: {
      index: '03 / CONTACT',
      heading: 'Write or follow along.',
      body: 'For questions, press notes, or just to say hello, reach out directly. Future builds and devlogs will be linked below.',
      colophonLeft: `© ${studioConfig.year} the hedgehog eyes`,
      colophonRight: 'Made in Czechia · Static site',
    },
  },
  cs: {
    metaTitle: 'the hedgehog eyes — Nezávislé herní studio',
    metaDescription:
      'the hedgehog eyes je solo herní studio z Česka. Momentálně pracuje na slovanské dark fantasy hře.',
    nav: {
      project: 'Projekt',
      studio: 'Studio',
      contact: 'Kontakt',
    },
    hero: {
      eyebrow: 'Nezávislé herní studio · Česko',
      lead: 'Solo vývojářské studio z Česka. Momentálně pracuji na dark fantasy hře postavené na vlhkých lesích, starém dřevě a syrovém slovanském folklóru.',
      primaryCta: 'Aktuální projekt',
      secondaryCta: 'Napsat zprávu',
      logoAlt: 'Logo studia the hedgehog eyes — černé špičaté bodliny, velké oči a červený nos',
      logoCaption: 'OBR. 01 — ZNAČKA STUDIA',
    },
    project: {
      index: '01 / VE VÝVOJI',
      tag: 'PRE-PRODUKCE',
      workingLabel: 'Pracovní název',
      title: 'Neoznámená slovanská dark fantasy',
      paragraphs: [
        'Daleko od pozlacených hradů a čistých hrdinů. Svět vychází z tichého neklidu středoevropských lesů, zapomenutých hraničních kamenů, chladného železa a pověstí, které ještě nebyly uhlazené pro děti.',
        'Vývoj jde záměrně pomalým tempem. Momentálně ladím hlavně atmosféru, pravidla světa a samotný pocit z pohybu šerem a blátem — víc ukážu, až to bude stát za to.',
      ],
      specs: [
        { label: 'Stav', value: 'Raný vývoj' },
        { label: 'Žánr', value: 'Dark fantasy' },
        { label: 'Prostředí', value: 'Slovanský folklór' },
        { label: 'Tým', value: 'Solo vývojář' },
        { label: 'Platforma', value: 'PC (v plánu)' },
      ],
      plateCaption: 'DESKA I — VIZUÁL VE VÝVOJI',
      imageAlt: 'Ukázka připravované slovanské dark fantasy hry',
    },
    studio: {
      index: '02 / STUDIO',
      heading: 'Malé záměrně, dělané v jednom páru rukou.',
      paragraphs: [
        'the hedgehog eyes je moje nezávislá značka z Česka. Bez tlaku vydavatele a bez zbytečného spěchu — cílem je dotáhnout do konce jednu soudržnou a poctivou hru, která neztratí své hrany.',
        'Když je celý projekt pod jednou střechou, drží návrh, kód i celkový směr u sebe. Je to pomalejší než práce v týmu, ale výsledek má jasný rukopis.',
      ],
      notes: [
        {
          numeral: 'I.',
          title: 'Solo práce',
          body: 'Všechno vzniká krok za krokem v jednom člověku, s rozsahem, který se dá skutečně dokončit.',
        },
        {
          numeral: 'II.',
          title: 'Domácí kořeny',
          body: 'Inspirace v krajině, jazyce a starých pověrách z okolí místo okoukaných šablon.',
        },
        {
          numeral: 'III.',
          title: 'Klidný vývoj',
          body: 'Žádné prázdné sliby ani předčasný povyk. Novinky tu přibudou ve chvíli, kdy bude co ukázat.',
        },
      ],
    },
    contact: {
      index: '03 / KONTAKT',
      heading: 'Ozvi se nebo sleduj vývoj.',
      body: 'Pro dotazy, zpětnou vazbu nebo jen pozdrav napiš přímo. Odkazy na budoucí buildy a zápisky z vývoje budou níže.',
      colophonLeft: `© ${studioConfig.year} the hedgehog eyes`,
      colophonRight: 'Vytvořeno v Česku · Statický web',
    },
  },
}
