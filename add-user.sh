#!/bin/bash

# Script per aggiungere utenti al database
# Uso: ./add-user.sh <email> <password>

set -e

# Colori per output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verifica che siamo nella directory del progetto
if [ ! -f "prisma/schema.prisma" ]; then
  echo -e "${RED}❌ Errore: esegui questo script dalla root del progetto!${NC}"
  exit 1
fi

# Verifica argomenti
if [ $# -lt 2 ]; then
  echo -e "${YELLOW}Uso: $0 <email> <password>${NC}"
  echo ""
  echo "Esempio:"
  echo "  $0 user@example.com mypassword123"
  echo ""
  exit 1
fi

EMAIL="$1"
PASSWORD="$2"

# Verifica validità email
if ! [[ "$EMAIL" =~ ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ ]]; then
  echo -e "${RED}❌ Errore: email non valida!${NC}"
  exit 1
fi

# Verifica lunghezza password
if [ ${#PASSWORD} -lt 8 ]; then
  echo -e "${RED}❌ Errore: la password deve avere almeno 8 caratteri!${NC}"
  exit 1
fi

# Carica le variabili d'ambiente
export $(grep -v '^#' .env.local | xargs)

# Crea uno script Node.js per aggiungere l'utente
SCRIPT_DIR="$(pwd)"
cat > "$SCRIPT_DIR/add-user-temp.js" << 'EOF'
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function addUser(email, password) {
  try {
    // Verifica se l'utente esiste già
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.error(`❌ Utente ${email} esiste già!`);
      process.exit(1);
    }

    // Hash della password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crea l'utente
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    console.log(`✅ Utente creato con successo!`);
    console.log(`   Email: ${user.email}`);
    console.log(`   ID: ${user.id}`);
    console.log(`   Data creazione: ${user.createdAt}`);

    process.exit(0);
  } catch (error) {
    console.error(`❌ Errore: ${error.message}`);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

const email = process.argv[2];
const password = process.argv[3];

if (!email || !password) {
  console.error('Uso: node add-user.js <email> <password>');
  process.exit(1);
}

addUser(email, password);
EOF

# Esegui lo script
echo -e "${YELLOW}⏳ Creazione utente...${NC}"
node "$SCRIPT_DIR/add-user-temp.js" "$EMAIL" "$PASSWORD"

# Cleanup
rm -f "$SCRIPT_DIR/add-user-temp.js"
