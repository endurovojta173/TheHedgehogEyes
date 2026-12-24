# The Hedgehog Eyes — web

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

## Úprava textů a kontaktů

Všechny texty (česky i anglicky), kontakty a nastavení najdeš v jednom souboru: **[`src/content.ts`](src/content.ts)**.

- **Kontakty**: V `studioConfig` můžeš upravit `email`, `instagramHandle` a `instagramUrl`.
- **Logo**: Oříznuté průhledné logo je v `public/logo.png` a favicon v `public/favicon.png`.

## Nasazení na GitHub Pages

V repozitáři je připravený workflow soubor `.github/workflows/deploy.yml` a relativní `base: './'` ve `vite.config.ts`, takže web funguje jak na `https://<uzivatel>.github.io/<repo>/`, tak na vlastní doméně.

1. Pushni kód do větve `main` na GitHubu.
2. V repozitáři otevři **Settings → Pages**.
3. U **Build and deployment → Source** vyber **GitHub Actions**.
4. Po prvním úspěšném běhu action *Deploy to GitHub Pages* bude web živý.
