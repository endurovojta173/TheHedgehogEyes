# the hedgehog eyes — web

Jednoduchý single-page web (React + TypeScript + Vite) připravený pro nasazení na **GitHub Pages**.

## Lokální vývoj

```bash
npm install
npm run dev
```

Kontrola typů a produkční build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Úprava textů, odkazů a artworku

Všechny texty (česky i anglicky), odkazy a nastavení najdeš v jednom souboru: **[`src/content.ts`](src/content.ts)**.

- **Kontaktní odkazy**: V `studioConfig.links` nahraď zástupné adresy (Email, GitHub, itch.io) za svoje skutečné.
- **Obrázek / screenshot hry**: Až budeš mít vlastní key art nebo screenshot, nahraj ho do `public/` (např. `public/key-art.jpg`) a v `src/content.ts` změň:
  ```ts
  projectImage: './key-art.jpg',
  ```
- **Logo**: Oříznuté průhledné logo je v `public/logo.png` a favicon v `public/favicon.png`.

## Nasazení na GitHub Pages

V repozitáři je připravený workflow soubor `.github/workflows/deploy.yml` a relativní `base: './'` ve `vite.config.ts`, takže web funguje jak na `https://<uzivatel>.github.io/<repo>/`, tak na vlastní doméně.

1. Pushni kód do větve `main` na GitHubu.
2. V repozitáři otevři **Settings → Pages**.
3. U **Build and deployment → Source** vyber **GitHub Actions**.
4. Po prvním úspěšném běhu action *Deploy to GitHub Pages* bude web živý.
