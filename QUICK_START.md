# ⚡ Quick Start - Itch.io Downloader

## 1️⃣ Primo Avvio (30 secondi)

```bash
# Vai nella cartella del progetto
cd /home/clochard/dev/personal/itch-io-downloader

# Avvia il server di sviluppo
npm run dev
```

Il server sta ascoltando su `http://localhost:3000` ✅

## 2️⃣ Configurazione Telegram (2 minuti)

### Step 1: Crea un Bot Telegram
1. Apri Telegram e cerca **@BotFather**
2. Scrivi `/newbot`
3. Dai un nome al bot (es: "MyItchioDownloader")
4. Dai un username (es: "myitchio_downloader_bot")
5. Copia il **TOKEN** fornito

### Step 2: Prendi il tuo Chat ID
1. Cerca il tuo bot appena creato
2. Scrivi qualsiasi messaggio al bot
3. Apri questo URL nel browser (sostituisci TOKEN):
   ```
   https://api.telegram.org/bot<TOKEN>/getUpdates
   ```
4. Troverai il "chat" → "id" (es: 123456789)

### Step 3: Configura .env.local
Modifica `.env.local`:
```bash
TELEGRAM_BOT_TOKEN="il-token-che-hai-copiato"
TELEGRAM_CHAT_ID="il-numero-che-hai-trovato"
CRON_SECRET="una-stringa-casuale-come-aBc123XyZ"
```

Riavvia il server! 🔄

## 3️⃣ Primo Utilizzo (1 minuto)

### Creazione Utente
Usa lo script per aggiungere un nuovo utente:

```bash
./add-user.sh user@example.com mypassword123
```

Se l'operazione va a buon fine, vedrai:
```
✅ Utente creato con successo!
   Email: user@example.com
   ID: 2
   Data creazione: Mon Mar 16 2026 18:25:13 GMT+0100
```

**Validazioni:**
- Email deve essere valida (user@domain.com)
- Password minimo 8 caratteri
- Email deve essere unica

### Login
1. Accedi con le tue credenziali
2. Verrai portato alla dashboard ✅

### Aggiungere il primo Link
1. Clicca "Aggiungi Link"
2. URL: copia un link itch.io (es: `https://example.itch.io`)
3. Termini: scrivi cosa cercare (es: `Linux, Release, Update`)
4. Clicca "Aggiungi"

## 4️⃣ Testare le Notifiche (30 secondi)

### Test manuale (da browser)
```javascript
// Apri la console del browser (F12) e copia questo:
const response = await fetch('/api/cron/check', {
  method: 'POST',
  headers: {
    'x-cron-secret': 'il-tuo-cron-secret'
  }
});
console.log(await response.json());
```

Se vedi `{"success":true, "checkedCount": 1}` ✅ Funziona!

### Ricevi una notifica Telegram?
Se il link contiene uno dei tuoi termini, Telegram ti manderà un messaggio! 📲

## 5️⃣ Setup Automatico Giornaliero (Opzionale)

### Opzione A: EasyCron (Gratis)
1. Vai su https://www.easycron.com
2. Clicca "Add a cron job"
3. Riempi i campi:
   - **Cron Expression**: `0 9 * * *` (09:00 ogni giorno)
   - **URL**: `https://tuodominio.com/api/cron/check`
   - **Request Method**: POST
   - **Custom HTTP Headers**: aggiungi header
     ```
     x-cron-secret: il-tuo-cron-secret
     ```
4. Clicca "Create"

Pronto! ✅ Il sistema controllerà i link ogni giorno alle 09:00

### Opzione B: Cron-job.org
Stessi step di EasyCron

### Opzione C: Dev Machine (Se resti sempre acceso)
```bash
# Installa node-cron localmente (già installato)
# Crea un file cron-local.js:
npm run dev
# E accedi a:
# http://localhost:3000/api/cron/check?x-cron-secret=il-tuo-segreto
```

## 🎯 Test Completo

```bash
# 1. Il server sta girando?
curl http://localhost:3000

# 2. Il database funziona?
DATABASE_URL="file:./prisma/dev.db" npx prisma studio

# 3. Le API rispondono?
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","confirmPassword":"password123"}'
```

## 📚 Prossimi Step

- [ ] Aggiungere più link
- [ ] Configurare il cron job
- [ ] Customizzare la dashboard
- [ ] Deploy in produzione (Vercel, Railway, etc.)

## 🆘 Errori Comuni

| Errore | Soluzione |
|--------|-----------|
| "Cannot find module" | `npm install` |
| Telegram non invia | Verifica TOKEN e CHAT_ID |
| Build fails | `rm -rf .next && npm run build` |
| Database locked | Riavvia il server |

## 📞 Aiuto

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 📊 [Prisma Docs](https://www.prisma.io/docs)
- 🤖 [Telegram Bot API](https://core.telegram.org/bots/api)

---

**Perfetto! Ora sei pronto a monitorare i link itch.io! 🚀**

Hai domande? Controlla FAQ.md!
