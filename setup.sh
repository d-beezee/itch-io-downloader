#!/bin/bash

# Setup Script per Itch.io Downloader

echo "🚀 Setup Itch.io Downloader"
echo "================================="

# Controlla se Node.js è installato
if ! command -v node &> /dev/null; then
    echo "❌ Node.js non è installato. Per favore installa Node.js 18+"
    exit 1
fi

echo "✅ Node.js trovato: $(node -v)"

# Installa le dipendenze
echo ""
echo "📦 Installazione dipendenze..."
npm install

# Configura il database
echo ""
echo "🗄️  Setup database..."
DATABASE_URL="file:./prisma/dev.db" npx prisma db push --skip-generate

# Genera il client Prisma
echo ""
echo "🔧 Generazione Prisma Client..."
DATABASE_URL="file:./prisma/dev.db" npx prisma generate

# Crea il file .env.local se non esiste
if [ ! -f .env.local ]; then
    echo ""
    echo "📝 Creazione .env.local..."
    cat > .env.local << 'EOF'
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="cambami-con-una-stringa-casuale-lunga-generata-nel-production"
TELEGRAM_BOT_TOKEN="YOUR_TELEGRAM_BOT_TOKEN"
TELEGRAM_CHAT_ID="YOUR_TELEGRAM_CHAT_ID"
CRON_SECRET="cambami-con-una-stringa-casuale-lunga"
EOF
    echo "✅ .env.local creato. CONFIGURA LE CREDENZIALI TELEGRAM!"
else
    echo "✅ .env.local già configurato"
fi

echo ""
echo "================================="
echo "✅ Setup completato!"
echo ""
echo "Prossimi step:"
echo "1. Configura le credenziali Telegram in .env.local"
echo "2. Esegui: npm run dev"
echo "3. Accedi a http://localhost:3000"
echo ""
echo "Per il bot Telegram:"
echo "  - Parla con @BotFather su Telegram"
echo "  - Copia il TELEGRAM_BOT_TOKEN"
echo "  - Invia un messaggio al tuo bot e accedi a:"
echo "    https://api.telegram.org/bot<TOKEN>/getUpdates"
echo "  - Copia il tuo TELEGRAM_CHAT_ID"
echo ""
