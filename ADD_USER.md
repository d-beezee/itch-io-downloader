# Script di Gestione Utenti

## Aggiungi Utente

Questo script bash ti permette di aggiungere nuovi utenti al database senza passare dalla registrazione web.

### Utilizzo

```bash
./add-user.sh <email> <password>
```

### Esempio

```bash
./add-user.sh user@example.com mypassword123
```

### Validazioni

Lo script esegue le seguenti validazioni:

- ✅ **Email valida**: Deve avere un formato corretto (user@domain.com)
- ✅ **Password di almeno 8 caratteri**: Sicurezza minima garantita
- ✅ **Email unica**: Non può creare utenti con email duplicate

### Output di Successo

```
⏳ Creazione utente...
✅ Utente creato con successo!
   Email: user@example.com
   ID: 2
   Data creazione: Mon Mar 16 2026 18:25:13 GMT+0100
```

### Errori Comuni

**Errore: Email non valida!**
```bash
./add-user.sh invalid-email short
# Soluzione: usa un formato email corretto
./add-user.sh user@example.com password123
```

**Errore: la password deve avere almeno 8 caratteri!**
```bash
./add-user.sh user@example.com short
# Soluzione: usa una password di almeno 8 caratteri
./add-user.sh user@example.com password123
```

**Errore: Utente <email> esiste già!**
```bash
./add-user.sh existing@example.com password123
# Soluzione: usa un'altra email
./add-user.sh newuser@example.com password123
```

### Verificare gli Utenti Creati

Puoi verificare gli utenti creati usando Prisma Studio:

```bash
npm exec prisma studio
```

Questo apre un'interfaccia web dove puoi visualizzare e gestire i dati del database.

### Accesso al Dashboard

Una volta creato un utente, puoi accedere al dashboard:

1. Avvia il server: `npm run dev`
2. Vai su http://localhost:3000/login
3. Accedi con le credenziali create
4. Aggiungi i tuoi link itch.io e i termini di ricerca

### Funzionalità Future

- [ ] Script per eliminare utenti
- [ ] Script per cambiare password
- [ ] Script per importare utenti da file CSV
