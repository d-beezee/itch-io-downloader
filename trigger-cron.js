#!/usr/bin/env node

/**
 * Script per triggerare manualmente il cron job
 * Uso: node trigger-cron.js [base_url]
 */

import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Colori ANSI
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
};

async function main() {
  const baseUrl = process.argv[2] || 'http://localhost:3000';

  // Leggi .env.local
  const envPath = path.join(__dirname, '.env.local');
  let cronSecret = null;

  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const cronSecretMatch = envContent.match(/CRON_SECRET="([^"]+)"/);
    if (cronSecretMatch) {
      cronSecret = cronSecretMatch[1];
    }
  }

  if (!cronSecret) {
    console.error(
      `${colors.red}❌ Errore: CRON_SECRET non trovato in .env.local${colors.reset}`
    );
    console.error('Aggiungi questa riga a .env.local:');
    console.error('  CRON_SECRET="una-stringa-casuale"');
    process.exit(1);
  }

  console.log(`${colors.blue}🔔 Triggering cron job...${colors.reset}`);
  console.log(`${colors.yellow}URL: ${baseUrl}/api/cron/check${colors.reset}`);
  console.log(`${colors.yellow}Secret: ${cronSecret}${colors.reset}`);
  console.log('');

  try {
    const response = await axios.post(`${baseUrl}/api/cron/check`, {}, {
      headers: {
        'x-cron-secret': cronSecret,
        'Content-Type': 'application/json',
      },
      validateStatus: () => true, // Non throw on any status
    });

    if (response.status === 200) {
      console.log(`${colors.green}✅ Success!${colors.reset}`);
      console.log('');
      console.log(`${colors.blue}Response:${colors.reset}`);
      console.log(JSON.stringify(response.data, null, 2));
      console.log('');
      console.log(
        `${colors.green}🎉 Cron job eseguito correttamente!${colors.reset}`
      );
    } else if (response.status === 401) {
      console.error(`${colors.red}❌ Unauthorized${colors.reset}`);
      console.error('Il CRON_SECRET è errato o assente');
      console.error('');
      console.error('Response:');
      console.error(JSON.stringify(response.data, null, 2));
      process.exit(1);
    } else {
      console.error(
        `${colors.red}❌ Error (HTTP ${response.status})${colors.reset}`
      );
      console.error('');
      console.error('Response:');
      console.error(JSON.stringify(response.data, null, 2));
      process.exit(1);
    }
  } catch (error) {
    console.error(`${colors.red}❌ Errore nella richiesta:${colors.reset}`);
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main();
