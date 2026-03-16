# 🎮 Itch.io Downloader

Un'applicazione web per monitorare link itch.io e ricevere notifiche Telegram quando vengono trovati i tuoi termini di ricerca.

## ✨ Funzionalità

- 🔐 **Autenticazione sicura** con JWT
- 🔗 **Gestione link itch.io** (aggiungi, elimina, visualizza)
- 🔍 **Ricerca personalizzata** per ogni link
- 📲 **Notifiche Telegram** quando vengono trovati match
- ⏰ **Verifiche giornaliere automatiche** via API
- 📊 **Dashboard intuitiva**

## 🚀 Quick Start

Vedi [QUICK_START.md](QUICK_START.md) per le istruzioni dettagliate.

### Setup Rapido

```bash
# Installa dipendenze
npm install

# Crea un utente
./add-user.sh user@example.com password123

# Avvia il server
npm run dev
```

Accedi a [http://localhost:3000/login](http://localhost:3000/login)

## 👤 Gestione Utenti

### Aggiungere un Utente

```bash
./add-user.sh email@example.com password123
```

Vedi [ADD_USER.md](ADD_USER.md) per dettagli completi.

## 🏗️ Architettura

```
📦 itch-io-downloader
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 api/            # API Routes
│   │   ├── 📁 dashboard/      # Dashboard page
│   │   └── 📁 login/          # Login page
│   ├── 📁 lib/                # Librerie utility
│   ├── 📁 hooks/              # React hooks
│   └── 📁 middleware/         # Middleware (disabled)
├── 📁 prisma/
│   └── schema.prisma          # Schema database
├── 📁 public/                 # File statici
├── .env.local                 # Variabili d'ambiente
└── next.config.js             # Config Next.js
```

## 🔧 Tecnologie

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js 16, API Routes
- **Database**: SQLite + Prisma ORM
- **Auth**: JWT (jsonwebtoken)
- **Scraping**: Axios + Cheerio
- **Notifications**: Telegram Bot API

## 📝 API Endpoints

### Autenticazione

- `POST /api/auth/login` - Login utente
  
### Link

- `GET /api/links` - Ottieni tutti i tuoi link
- `POST /api/links` - Crea nuovo link con termini di ricerca
- `DELETE /api/links/[id]` - Elimina un link

### Cron

- `POST /api/cron/check` - Verifica tutti i link (richiede x-cron-secret header)

## 🤖 Configurazione Telegram

1. Crea bot con @BotFather
2. Ottieni chat ID dalle API Telegram
3. Configura `.env.local`

Vedi [QUICK_START.md](QUICK_START.md) sezione 2️⃣ per i dettagli.

## 🗄️ Schema Database

```sql
User
├── id (Int, PK)
├── email (String, unique)
├── password (String)
├── createdAt (DateTime)
└── links (Relation)

ItchLink
├── id (Int, PK)
├── url (String)
├── userId (Int, FK)
├── lastChecked (DateTime, nullable)
├── searchTerms (Relation)
└── checkResults (Relation)

SearchTerm
├── id (Int, PK)
├── term (String)
└── linkId (Int, FK)

CheckResult
├── id (Int, PK)
├── linkId (Int, FK)
├── found (Boolean)
└── matchedTerms (String, JSON)
```

## 🧪 Testing

```bash
# Build il progetto
npm run build

# Avvia Prisma Studio per visualizzare il database
npx prisma studio

# Test API con curl
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

## 📚 Documentazione

- [QUICK_START.md](QUICK_START.md) - Guide rapida
- [ADD_USER.md](ADD_USER.md) - Gestione utenti
- [FAQ.md](FAQ.md) - Domande frequenti
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Panoramica progetto

## 🐛 Troubleshooting

| Problema | Soluzione |
|----------|-----------|
| "Cannot find module" | `npm install` |
| Database non esiste | `export DATABASE_URL="file:./prisma/dev.db" && npx prisma db push` |
| Porta 3000 occupata | `lsof -i :3000` e uccidi il processo |
| Telegram non invia | Verifica TOKEN e CHAT_ID in `.env.local` |

## 📦 Versioni

- **Node.js**: 18+
- **Next.js**: 16.1.6
- **Prisma**: 5.22.0
- **React**: 19

## 📄 Licenza

MIT

## 🚀 Deploy

Consigliato su:
- [Vercel](https://vercel.com)
- [Railway](https://railway.app)
- [Fly.io](https://fly.io)

---

**Fatto! Inizia a monitorare i tuoi link itch.io! 🎮**

