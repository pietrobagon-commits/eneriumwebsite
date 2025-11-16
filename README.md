# 🏋️ ENERIUM - Premium Sports Supplements E-Commerce

> **REBUILD . RELOAD . REVIVE**

Un e-commerce completo e moderno per integratori sportivi premium, costruito con le tecnologie web più avanzate.

## ✨ Caratteristiche Principali

### 🎨 Design & UX
- **Design Premium**: Interfaccia pulita, moderna e professionale ispirata ai migliori brand del settore
- **Animazioni Fluide**: Transizioni e micro-interazioni con Framer Motion
- **Responsive**: Perfettamente ottimizzato per mobile, tablet e desktop
- **Dark Mode Ready**: Sistema di colori preparato per modalità scura

### 🛍️ E-Commerce Features
- **Catalogo Prodotti**: 12 prodotti pre-caricati su 3 linee (Performance, Daily Essentials, Health & Longevity)
- **Filtri Avanzati**: Filtra per linea prodotto, categoria, prezzo, ingredienti
- **Carrello Intelligente**: Slide-over cart con calcolo spedizione gratuita sopra €50
- **Product Detail**: Pagine prodotto dettagliate con galleria immagini, varianti, ingredienti, recensioni
- **Gestione Varianti**: Supporto per diverse taglie, gusti e formati
- **Wishlist**: Salva i prodotti preferiti per dopo

### 🔧 Stack Tecnologico

#### Frontend
- **Next.js 14+** - React framework con App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animazioni e transizioni

#### State Management & Forms
- **Zustand** - Gestione stato carrello (con persistenza localStorage)
- **React Hook Form + Zod** - Form management e validazione

#### UI Components
- **Radix UI** - Componenti accessibili headless
- **Lucide React** - Icone moderne
- **React Hot Toast** - Notifiche eleganti

#### Backend & Database (Pronto per integrazione)
- **Supabase** - PostgreSQL database + Authentication
- **NextAuth.js** - Authentication
- **Stripe** - Pagamenti
- **Resend** - Email transazionali

## 🚀 Quick Start

### Prerequisiti
- Node.js 18+
- npm

### Installazione

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

## ⚙️ Configurazione (Opzionale)

### Setup Database Supabase

1. Crea un nuovo progetto su [Supabase](https://supabase.com)
2. Vai su SQL Editor
3. Copia e incolla il contenuto di `supabase-schema.sql`
4. Crea file `.env.local` con le credenziali (vedi `.env.example`)

### Setup Stripe

1. Crea un account su [Stripe](https://stripe.com)
2. Copia le API Keys in `.env.local`

## 📁 Struttura del Progetto

```
enerium-ecommerce/
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── page.tsx       # Homepage
│   │   ├── layout.tsx     # Layout principale
│   │   └── prodotti/      # Catalogo e dettaglio prodotti
│   ├── components/        # Componenti React
│   │   ├── ui/           # Componenti UI base
│   │   ├── layout/       # Header, Footer, Cart
│   │   ├── home/         # Sezioni homepage
│   │   └── products/     # Componenti prodotti
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript definitions
│   ├── store/            # Zustand stores
│   └── data/             # Seed data (12 prodotti)
├── supabase-schema.sql   # Schema database
└── .env.example          # Esempio env variables
```

## 🎨 Design System

### Colori Brand

- **Performance**: `#E63946` (Rosso energico)
- **Daily**: `#457B9D` (Blu professionale)
- **Longevity**: `#2A9D8F` (Verde salute)
- **Accent**: `#F1C40F` (Oro per CTA)

### Typography

- **Font Primario**: Inter
- **Font Heading**: Sora (bold)

## 📦 Prodotti Inclusi

### Performance Line
- PRE-IGNITE - Pre-workout premium
- AMINO-RELOAD - EAA + BCAA intra-workout
- POST-REVIVE - Post-workout all-in-one
- PUMP-MATRIX - Pump senza stimolanti

### Daily Essentials
- ULTRA-MULTI - Multivitaminico completo
- OMEGA-3 ULTRA - Omega-3 concentrati
- CREATINE PRO - Creapure® pura
- VITAMIN-D3+K2 - Formula sinergica

### Health & Longevity
- NMN-LONGEVITY - NAD+ booster
- ATP-BOOST - Energia mitocondriale
- DIGEST-ENZYME - Enzimi digestivi
- SLEEP-RESTORE - Formula sonno

## 🛠️ Comandi

```bash
npm run dev          # Server sviluppo
npm run build        # Build produzione
npm run start        # Avvia build
npm run lint         # ESLint
```

## 🚢 Deploy su Vercel

1. Push su GitHub
2. Importa progetto su Vercel
3. Deploy automatico

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📝 Roadmap

- [x] Homepage completa
- [x] Catalogo prodotti
- [x] Pagine dettaglio
- [x] Carrello funzionante
- [ ] Integrazione Supabase
- [ ] Checkout Stripe
- [ ] Sistema recensioni
- [ ] Admin panel

## 📄 Licenza

MIT License

## 👤 Contatti

**ENERIUM Team**
- Website: enerium.com
- Instagram: @enerium_official

---

*REBUILD . RELOAD . REVIVE*
