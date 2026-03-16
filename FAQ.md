# ❓ FAQ - Itch.io Downloader

## 🔐 Autenticazione

### Come cambio la password?
Attualmente non c'è una funzione per cambiarla. Puoi elimare l'utente dal database e registrarti di nuovo:
```bash
DATABASE_URL="file:./prisma/dev.db" npx prisma studio
```

### Posso accedere da più dispositivi?
Sì! Ogni dispositivo riceve il suo token JWT. I token scadono dopo 7 giorni.

### Il token è salvo nel localStorage?
Sì, viene salvato nel browser. Per la massima sicurezza in produzione, considera un sistema di cookies HttpOnly.

## 📊 Monitoraggio Link

### Quanti link posso aggiungere?
Illimitati! Dipende solo dal tuo database.

### Quanti termini di ricerca posso avere per link?
Illimitati! Prova a mantenerli pertinenti per evitare falsi positivi.

### Come funziona la ricerca?
La ricerca è case-insensitive. Cerca nei termini nell'intero contenuto HTML della pagina.

### Posso cercare regex?
No, attualmente è solo ricerca di stringa. Puoi migliorare il codice aggiungendo regex!

### Che velocità ha il controllo?
Dipende dalla velocità della pagina itch.io. In media ~2-3 secondi per pagina.

## 🤖 Telegram

### Non ricevo le notifiche
Controlla:
1. Il token bot è corretto? (`TELEGRAM_BOT_TOKEN`)
2. L'ID chat è corretto? (`TELEGRAM_CHAT_ID`)
3. Hai inviato almeno un messaggio al bot?
4. Il bot è attivo?

Per debug:
```bash
curl "https://api.telegram.org/bot<TOKEN>/getMe"
```

### Posso ricevere notifiche in un gruppo?
Sì! Aggiungi il bot al gruppo e usa l'ID chat del gruppo.

### Posso ricevere notifiche in più chat?
Attualmente no. Modifica la funzione `sendTelegramMessage()` per supportare più chat.

### Le notifiche hanno limitazioni?
Telegram limita a ~30 messaggi al minuto per chat. Dovrebbe bastare per la maggior parte degli usi.

## 🔄 Cron Job

### Come configuro il cron job?
Usa EasyCron, Cron-job.org, o altri servizi:
- URL: `https://tuo-dominio.com/api/cron/check`
- Header: `x-cron-secret: il-tuo-cron-secret`
- Frequenza: ogni giorno all'ora che preferisci

### Posso eseguire il check ogni ora?
Sì, cambia la frequenza nel servizio cron.

### Posso eseguire il check localmente?
Sì, ma dovresti avere il server sempre acceso. Usa un Raspberry Pi o un VPS.

### Cosa succede se il check fallisce?
Il link rimane immutato. Il prossimo check lo proverà di nuovo.

## 🗄️ Database

### Dove sono salvati i dati?
In `prisma/dev.db` (SQLite locale).

### Come faccio il backup?
Copia il file `prisma/dev.db` da qualche parte al sicuro.

### Posso usare PostgreSQL?
Sì! Modifica `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Poi riconetti il database:
```bash
DATABASE_URL="postgresql://..." npx prisma db push
```

### Come visualizzo i dati?
```bash
DATABASE_URL="file:./prisma/dev.db" npx prisma studio
```

## 🚀 Deployment

### Posso deployare su Vercel?
Sì, ma con limitazioni:
- Non puoi salvare file (database SQLite)
- Usa PostgreSQL per produzione

### Quale host consigli?
- **Semplice (SQLite)**: Railway, Render
- **Scalabile (PostgreSQL)**: Vercel, Fly.io, Railway, AWS

### Il cron job funziona in produzione?
Sì, ma devi usare un servizio esterno (EasyCron, etc.) come da istruzioni.

## 🔧 Sviluppo

### Come aggiungo una nuova funzione?
1. Aggiungi il modello a `prisma/schema.prisma`
2. Esegui `DATABASE_URL="file:./prisma/dev.db" npx prisma db push`
3. Crea l'API endpoint in `src/app/api/`
4. Aggiungi il componente React nel frontend

### Come faccio il debug?
```bash
# Debug database
DATABASE_URL="file:./prisma/dev.db" npx prisma studio

# Log server (vedi console in npm run dev)
# Log client (F12 > Console)
```

### Posso aggiungere autenticazione OAuth?
Sì! Usa NextAuth.js v4 o Supabase Auth.

## 📝 Tips & Tricks

### Come evito falsi positivi?
- Usa termini specifici (es: "Windows x64 v1.5" invece di "Windows")
- Aggiungi più termini correlati

### Come monitoro più creatori?
Crea account diversi e accedi da finestre diverse (o usa più browser).

### Come esporto i dati?
```bash
DATABASE_URL="file:./prisma/dev.db" npx prisma db seed
```

## ⚠️ Problemi Comuni

### "Module not found" al build
```bash
npm install
npm run build
```

### "Too many open files" in dev
Riavvia il server: `Ctrl+C` e `npm run dev`

### Database locked
Significa che c'è un processo che sta usando il database. Riavvia tutto.

### Errore CORS
Il backend e frontend devono stare sullo stesso dominio. In produzione configura i CORS corretti.

## 🤝 Supporto

Se hai dubbi, controlla:
1. La documentazione di [Next.js](https://nextjs.org/docs)
2. La documentazione di [Prisma](https://www.prisma.io/docs/)
3. La [Telegram Bot API](https://core.telegram.org/bots/api)

Buona fortuna! 🎉
