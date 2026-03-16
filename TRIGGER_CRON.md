# Trigger Cron Job

Script per triggerare manualmente il cron job che verifica i link itch.io.

## 📋 Script Disponibili

### 1. Bash Script (Consigliato)

```bash
./trigger-cron.sh
```

**Opzioni:**
```bash
# URL di default (localhost:3000)
./trigger-cron.sh

# URL personalizzato
./trigger-cron.sh http://tuodominio.com
```

**Esempio con output:**
```
🔔 Triggering cron job...
URL: http://localhost:3000/api/cron/check
Secret: your-cron-secret

✅ Success!

Response:
{
  "success": true,
  "checkedCount": 2,
  "foundCount": 1,
  "timestamp": "2026-03-16T18:30:00.000Z"
}

🎉 Cron job eseguito correttamente!
```

### 2. Node.js Script

```bash
node trigger-cron.js
```

**Opzioni:**
```bash
# URL di default
node trigger-cron.js

# URL personalizzato
node trigger-cron.js http://tuodominio.com
```

### 3. Curl Diretto

```bash
# Se preferisci usare curl direttamente
curl -X POST http://localhost:3000/api/cron/check \
  -H "x-cron-secret: your-cron-secret" \
  -H "Content-Type: application/json"
```

## 🔑 Requisiti

Il script automaticamente legge `CRON_SECRET` da `.env.local`:

```bash
# .env.local
CRON_SECRET="una-stringa-casuale-sicura"
```

Se manca, lo script ti mostrerà un errore:
```
❌ Errore: CRON_SECRET non trovato in .env.local
Aggiungi questa riga a .env.local:
  CRON_SECRET="una-stringa-casuale"
```

## 📊 Output della Risposta

### Successo (200)
```json
{
  "success": true,
  "checkedCount": 3,
  "foundCount": 1,
  "timestamp": "2026-03-16T18:30:45.123Z"
}
```

**Significato:**
- `checkedCount`: numero di link verificati
- `foundCount`: numero di link con risultati positivi (termini trovati o copie finite)
- `timestamp`: quando è stato eseguito il check

### Errore di Autenticazione (401)
```json
{
  "error": "Unauthorized"
}
```

**Soluzione:** Verifica che `CRON_SECRET` sia corretto in `.env.local`

## 🔄 Integrazioni

### Con EasyCron

1. Copia il comando bash:
   ```bash
   ./trigger-cron.sh https://tuodominio.com
   ```

2. Crea un cron job in EasyCron:
   - **URL**: `https://tuodominio.com/api/cron/check`
   - **Method**: POST
   - **Headers**: 
     ```
     x-cron-secret: your-cron-secret
     ```
   - **Schedule**: `0 9 * * *` (09:00 ogni giorno)

### Con Cron-job.org

Stessi step di EasyCron.

### Con GitHub Actions

```yaml
name: Daily Itch.io Check
on:
  schedule:
    - cron: '0 9 * * *'

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger cron job
        run: |
          curl -X POST https://tuodominio.com/api/cron/check \
            -H "x-cron-secret: ${{ secrets.CRON_SECRET }}" \
            -H "Content-Type: application/json"
```

### Con Node-Cron (Locale)

Se vuoi che giri sempre nel tuo server:

```bash
# Installa node-cron
npm install node-cron

# Crea cron-local.js
# (vedi esempio sotto)
```

**cron-local.js:**
```javascript
import cron from 'node-cron';
import axios from 'axios';

const CRON_SECRET = process.env.CRON_SECRET;
const BASE_URL = 'http://localhost:3000';

// Ogni giorno alle 09:00
cron.schedule('0 9 * * *', async () => {
  console.log('Executing scheduled cron job...');
  try {
    const response = await axios.post(`${BASE_URL}/api/cron/check`, {}, {
      headers: { 'x-cron-secret': CRON_SECRET }
    });
    console.log('✅ Cron job completed:', response.data);
  } catch (error) {
    console.error('❌ Cron job failed:', error.message);
  }
});

console.log('Cron job scheduled. Press Ctrl+C to stop.');
```

**Avvia con:**
```bash
node cron-local.js
```

## 📝 Comandi Utili

### Test rapido
```bash
./trigger-cron.sh
```

### Test con output verboso
```bash
curl -v -X POST http://localhost:3000/api/cron/check \
  -H "x-cron-secret: $(grep CRON_SECRET .env.local | cut -d'"' -f2)"
```

### Test con jq (parsing JSON)
```bash
./trigger-cron.sh | jq '.foundCount'
```

### Test ricorrente ogni 5 minuti
```bash
while true; do
  ./trigger-cron.sh
  sleep 300
done
```

## 🐛 Troubleshooting

### "CRON_SECRET non trovato"
- ✅ Verifica che `.env.local` esista
- ✅ Verifica che contenga `CRON_SECRET="..."`
- ✅ Ricarica il terminale dopo aver modificato `.env.local`

### "Unauthorized (401)"
- ✅ Verifica che il valore di `CRON_SECRET` sia corretto
- ✅ Verifica che sia lo stesso in `.env.local` e nello script
- ✅ Assicurati di non avere spazi attorno al valore

### "Connection refused"
- ✅ Verifica che il server Next.js sia in esecuzione: `npm run dev`
- ✅ Verifica che stia sulla porta corretta (di default 3000)
- ✅ Usa `./trigger-cron.sh http://localhost:3001` se su porta diversa

### "No links to check"
- ✅ Non è un errore! Significa che non hai ancora aggiunto link
- ✅ Aggiungi link dal dashboard
- ✅ Poi triggera di nuovo il cron

## ✅ Checklist

Prima di mettere in produzione:

- [ ] Ho verificato che `.env.local` contiene `CRON_SECRET`
- [ ] Ho testato `./trigger-cron.sh` localmente
- [ ] Ho aggiunto almeno un link dal dashboard
- [ ] Ho configurato le notifiche Telegram (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
- [ ] Ho testato il trigger cron e ho ricevuto una notifica Telegram
- [ ] Ho configurato il cron job esterno (EasyCron, GitHub Actions, etc.)

---

**Pronto a monitorare i tuoi link! 🚀**
