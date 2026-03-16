# Community Copies Check

## Funzionalità

Il sistema ora controlla automaticamente se ci sono ancora **copie disponibili** per i giochi itch.io durante la verifica giornaliera.

## Come Funziona

Quando il cron job esegue il check:

1. **Cerca i termini di ricerca** nel contenuto della pagina
2. **Controlla la sezione rewards** per verificare lo stato delle copie
3. **Invia un alert Telegram** se:
   - Viene trovato uno dei tuoi termini di ricerca, OPPURE
   - Tutte le copie sono state rivendicate ("All copies claimed!")

## Messaggi di Notifica

### Quando vengono trovati i tuoi termini:
```
🎉 Itch.io Link Check

📍 Link: https://example.itch.io
✅ Trovati: Linux, Release, Update
```

### Quando le copie finiscono:
```
🎉 Itch.io Link Check

📍 Link: https://example.itch.io
⚠️ Attenzione: Tutte le copie sono state rivendicate!
```

### Quando entrambi:
```
🎉 Itch.io Link Check

📍 Link: https://example.itch.io
✅ Trovati: Linux
⚠️ Attenzione: Tutte le copie sono state rivendicate!
```

## Database

I risultati del check vengono salvati in `CheckResult` con la struttura:

```json
{
  "found": true,
  "matchedTerms": {
    "searchTerms": ["Linux", "Release"],
    "copiesAvailable": false
  }
}
```

Questo ti permette di tenere traccia storica di quando le copie si esauriscono.

## Implementazione Tecnica

### Funzione: `hasCommunityCopies()`

**File**: `src/lib/scraper.ts`

```typescript
export async function hasCommunityCopies(url: string): Promise<boolean> {
  // Fetcha il contenuto della pagina
  // Cerca il selector .rewards
  // Controlla se contiene "All copies claimed!"
  // Ritorna true se copie disponibili, false se non disponibili
}
```

**Dipendenze**: 
- axios (già presente)
- cheerio (già presente)
- Nessuna nuova dipendenza richiesta!

### Integrazione nel Cron Job

**File**: `src/app/api/cron/check/route.ts`

```typescript
const hasCopies = await hasCommunityCopies(link.url);

if (matchedTerms.length > 0 || !hasCopies) {
  // Invia notifica Telegram
  // Salva nel database
}
```

## Testing

### Test Manuale

```bash
# Tramite curl (richiede x-cron-secret header)
curl -X POST http://localhost:3000/api/cron/check \
  -H "x-cron-secret: your-cron-secret"
```

### Test da Browser Console

```javascript
const response = await fetch('/api/cron/check', {
  method: 'POST',
  headers: {
    'x-cron-secret': 'your-cron-secret'
  }
});
console.log(await response.json());
```

### Verificare nel Database

```bash
# Apri Prisma Studio
npx prisma studio

# Vai nella tab CheckResult e filtra per "copiesAvailable": false
```

## Limiti Conosciuti

- La funzione assume che il selector `.rewards` sia presente e immutato nel tempo
- Se itch.io cambia il loro HTML structure, potrebbe non funzionare
- Il timeout è di 10 secondi per ogni request

## Prossimi Miglioramenti

- [ ] Aggiungere polling su link specifici senza aspettare il cron
- [ ] Configurare alerting diverso per "copie finite" vs "termini trovati"
- [ ] Aggiungere statistiche su quanto tempo le copie rimangono disponibili
- [ ] Cachare i risultati per evitare troppe richieste HTTP

---

**La funzione è pronta all'uso! 🚀**
