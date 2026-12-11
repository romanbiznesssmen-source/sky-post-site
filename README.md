# TradeGround

Landing page — Next.js 16 + React + TypeScript.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
├── public/media/          # assets used by the app
│   ├── hero/
│   ├── one-place/
│   ├── telegram/
│   ├── everyone/
│   │   ├── private/
│   │   └── business/
│   ├── connects/
│   ├── germany/
│   └── footer/
├── src/
│   ├── app/               # App Router
│   └── components/        # page sections 01–07
└── design/                # original design exports (source)
    ├── 01-hero/
    ├── 02-one-place/
    ├── 03-telegram/
    ├── 04-everyone/
    ├── 05-connects/
    ├── 06-germany/
    └── 07-footer/
```

`public/media` — runtime assets for Next.js.  
`design` — исходники з макета (не підключаються в код напряму).
