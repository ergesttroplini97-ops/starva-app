# New Beauty Center Barby

Applicazione web per la gestione di un salone di bellezza di lusso a Busto Arsizio (VA). Include flusso di prenotazione per i clienti, calendario interattivo e dashboard admin con statistiche e mini-CRM.

## Funzionalità

### Per il Cliente
- **Prenotazione multi-step**: selezione servizio → operatore → data/ora → dati cliente → riepilogo
- **Calendario settimanale**: visualizzazione appuntamenti in griglia oraria
- **7 operatori** con specializzazioni e rating
- **12 servizi** divisi per categorie (Capelli, Barba, Viso, Unghie, Corpo, Depilazione)

### Per il Proprietario
- **Dashboard Admin** protetta da password (`barby2026`)
- **KPI in tempo reale**: fatturato, prenotazioni, media prezzo, no-show
- **Grafici nativi**: fatturato settimanale (bar chart), per categoria (pie chart)
- **Tabella prenotazioni** gestibile con filtri e azioni
- **Mini-CRM clienti** con ricerca, storico visite, punti fedeltà
- **Export CSV** delle prenotazioni

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- shadcn/ui
- localStorage (persistenza locale) — **pronto per migrare a Supabase**

## Avvio locale

```bash
npm install
npm run dev
```

## Build produzione

```bash
npm run build
```

## Deploy

La cartella `dist/` è pronta per essere deployata su qualsiasi hosting statico (Vercel, Netlify, GitHub Pages, Firebase Hosting).

---

## Collegamento Database Reale (Supabase)

### 1. Crea un progetto su Supabase (gratuito)

Vai su [supabase.com](https://supabase.com) e crea un account. Il free tier include:
- 500 MB database
- 500K richieste API/giorno
- Hosting incluso

### 2. Esegui lo schema SQL

Nella SQL Editor di Supabase, esegui lo script in `supabase/schema.sql`.

### 3. Configura l'app

Crea un file `.env` nella root:

```env
VITE_SUPABASE_URL=https://TUO-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=TUA-ANON-KEY
```

Installa il client:

```bash
npm install @supabase/supabase-js
```

### 4. Sostituisci localStorage con Supabase

Vedi `src/hooks/useAppState.ts` — sostituisci le chiamate localStorage con le API Supabase.

## Struttura del Progetto

```
src/
  components/       # Componenti riutilizzabili (Navbar, LoginModal, Avatar)
  sections/         # Pagine principali (Landing, Booking, Calendar, Dashboard)
  hooks/            # useAppState — stato globale con localStorage
  lib/              # Dati mock, utilità, funzioni business
  types/            # TypeScript types
```

## License

MIT
