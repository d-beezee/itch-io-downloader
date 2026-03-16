#!/bin/bash

# Script per triggerare manualmente il cron job
# Uso: ./trigger-cron.sh [base_url]

set -e

# Colori per output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# URL di default
BASE_URL="${1:-http://localhost:3001}"

# Carica le variabili d'ambiente
if [ -f .env.local ]; then
  export $(grep -v '^#' .env.local | xargs)
fi

# Verifica che CRON_SECRET sia impostato
if [ -z "$CRON_SECRET" ]; then
  echo -e "${RED}❌ Errore: CRON_SECRET non trovato in .env.local${NC}"
  echo "Aggiungi questa riga a .env.local:"
  echo "  CRON_SECRET=\"una-stringa-casuale\""
  exit 1
fi

echo -e "${BLUE}🔔 Triggering cron job...${NC}"
echo -e "${YELLOW}URL: ${BASE_URL}/api/cron/check${NC}"
echo -e "${YELLOW}Secret: ${CRON_SECRET}${NC}"
echo ""

# Fai la richiesta POST al cron endpoint
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}/api/cron/check" \
  -H "x-cron-secret: ${CRON_SECRET}" \
  -H "Content-Type: application/json")

# Separa il body dallo status code
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

# Colora il risultato in base allo status code
if [ "$HTTP_CODE" = "200" ]; then
  echo -e "${GREEN}✅ Success!${NC}"
  echo ""
  echo -e "${BLUE}Response:${NC}"
  echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
  echo ""
  echo -e "${GREEN}🎉 Cron job eseguito correttamente!${NC}"
elif [ "$HTTP_CODE" = "401" ]; then
  echo -e "${RED}❌ Unauthorized${NC}"
  echo "Il CRON_SECRET è errato o assente"
  echo ""
  echo "Response:"
  echo "$BODY"
  exit 1
else
  echo -e "${RED}❌ Error (HTTP $HTTP_CODE)${NC}"
  echo ""
  echo "Response:"
  echo "$BODY"
  exit 1
fi
