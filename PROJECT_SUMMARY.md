# 🚀 Itch.io Downloader - Progetto Completato

Il tuo progetto Next.js è stato creato con successo! Un'applicazione web completa per monitorare link itch.io e ricevere notifiche su Telegram.

## 📋 Cosa è stato creato

### Backend
- ✅ **API di Autenticazione** (`/api/auth/`)
  - `POST /api/auth/login` - Accedi con email e password
  - `POST /api/auth/register` - Crea un nuovo account
  
- ✅ **API per Gestire Link** (`/api/links/`)
  - `GET /api/links` - Ottieni tutti i tuoi link
  - `POST /api/links` - Aggiungi un nuovo link con termini di ricerca
  - `DELETE /api/links/[id]` - Elimina un link
  
- ✅ **Cron Job** (`/api/cron/check`)
  - Controlla automaticamente tutti i link
  - Cerca i termini configurati nel contenuto della pagina
  - Invia notifiche su Telegram se trova i termini

### Frontend
- ✅ **Pagina di Login** (`/login`)
  - Form di accesso con convalida
  - Link al modulo di registrazione
  
- ✅ **Pagina di Registrazione** (`/register`)
  - Form di creazione account con validazione password
  - Link al modulo di login
  
- ✅ **Dashboard** (`/dashboard`)
  - Visualizza i tuoi link
  - Aggiungi nuovi link con termini di ricerca
  - Visualizza l'ultimo controllo effettuato
  - Elimina link non più necessari

### Database
- ✅ **SQLite con Prisma ORM**
  - Modello `User` - Gestione utenti
  - Modello `ItchLink` - Link monitorati
  - Modello `SearchTerm` - Termini di ricerca
  - Modello `CheckResult` - Risultati dei controlli

### Sicurezza
- ✅ **JWT Authentication** - Token-based auth
- ✅ **Password Hashing** - bcryptjs per hash sicuro
- ✅ **CORS e Protezione** - Protezione API endpoints

## 🛠️ Come Iniziare

### 1. Configurazione delle credenziali Telegram

Crea un bot Telegram con [@BotFather](https://t.me/botfather):

```bash
# Nel file .env.local, aggiungi:
TELEGRAM_BOT_TOKEN="il-tuo-token-bot"
TELEGRAM_CHAT_ID="il-tuo-id-chat"
CRON_SECRET="una-chiave-casuale-lunga"
```

### 2. Avviare il server di sviluppo

```bash
npm run dev
```

Accedi a `http://localhost:3000`

### 3. Registrazione e Login

1. Vai a `/register` e crea un account
2. Accedi con le tue credenziali
3. Verrai reindirizzato alla dashboard

### 4. Aggiungere un Link

1. Clicca "Aggiungi Link" nella dashboard
2. Inserisci l'URL di un link itch.io
3. Aggiungi i termini di ricerca (es: "Linux, Release, v1.0")
4. Clicca "Aggiungi"

### 5. Configurare il Cron Job

Per il controllo automatico giornaliero, usa uno di questi servizi:

#### EasyCron
1. Vai su https://www.easycron.com/
2. Aggiungi un nuovo cron job
3. URL: `https://tuo-dominio.com/api/cron/check`
4. Header: `x-cron-secret: il-tuo-cron-secret`
5. Frequenza: Ogni giorno (es: 09:00)

#### Cron-job.org
1. Vai su https://cron-job.org/
2. Crea un nuovo cron job
3. Configura come sopra

## 📁 Struttura del Progetto

```
/src
├── /app
│   ├── /api
│   │   ├── /auth
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   ├── /links
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   └── /cron
│   │       └── check/route.ts
│   ├── /dashboard
│   │   └── page.tsx
│   ├── /login
│   │   └── page.tsx
│   ├── /register
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── /lib
│   ├── jwt.ts (gestione token)
│   ├── prisma.ts (client database)
│   ├── scraper.ts (web scraping)
│   └── telegram.ts (notifiche)
└── /hooks
    └── useAuth.ts (hook autenticazione)

/prisma
└── schema.prisma (schema database)
```

## 🔧 Variabili d'Ambiente

```bash
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="chiave-segreta-jwt-lunga-e-casuale"
TELEGRAM_BOT_TOKEN="il-token-del-bot-telegram"
TELEGRAM_CHAT_ID="il-tuo-id-chat-telegram"
CRON_SECRET="chiave-segreta-per-il-cron-job"
```

## 📝 Comandi Utili

```bash
# Sviluppo
npm run dev

# Build produzione
npm run build

# Start produzione
npm start

# ESLint
npm run lint

# Sincronizzare database
DATABASE_URL="file:./prisma/dev.db" npx prisma db push

# Visualizzare database
DATABASE_URL="file:./prisma/dev.db" npx prisma studio
```

## 🚀 Deploy

### Vercel (Consigliato)
```bash
# Installa Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Railway/Heroku
Aggiungi le variabili d'ambiente nel pannello di configurazione e il progetto è pronto!

## 💡 Prossimi Passi

Cose che puoi aggiungere:

1. **Dashboard Statistiche** - Visualizza i risultati storici
2. **Notifiche Email** - Oltre a Telegram
3. **Multiple Telegram Channels** - Instrada diverse ricerche a canali diversi
4. **Rate Limiting** - Protezione contro abusi
5. **Admin Panel** - Visualizza tutti gli utenti
6. **Backup Automatici** - Salva i dati regolarmente

## ⚠️ Note Importanti

1. **Sicurezza**: Cambia `JWT_SECRET` e `CRON_SECRET` in produzione con stringhe casuali lunghe
2. **HTTPS**: Usa sempre HTTPS in produzione
3. **Rate Limiting**: Considera di aggiungere rate limiting alle API
4. **Database**: Per produzioni large, considera di usare PostgreSQL invece di SQLite

## 🐛 Troubleshooting

### Errore di connessione database
```bash
DATABASE_URL="file:./prisma/dev.db" npx prisma db push --skip-generate
```

### Telegram non invia messaggi
- Verifica che il bot sia attivo su Telegram
- Controlla che `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` siano corretti
- Invia un messaggio al bot prima di testare

### Errori di build
```bash
rm -rf .next
npm run build
```

## 📞 Supporto

Per aiuto:
- Consulta la documentazione di [Next.js](https://nextjs.org/docs)
- Consulta la documentazione di [Prisma](https://www.prisma.io/docs/)
- Consulta la [Telegram Bot API](https://core.telegram.org/bots/api)

Buon divertimento! 🎉
