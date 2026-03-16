import axios from 'axios';

export async function sendTelegramMessage(message: string,url:string): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn('⚠️ Telegram not configured (missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID)');
    return false;
  }

  // Check if using placeholder values
  if (botToken === 'YOUR_TELEGRAM_BOT_TOKEN' || chatId === 'YOUR_TELEGRAM_CHAT_ID') {
    console.warn('⚠️ Telegram using placeholder values. Configure in .env.local to enable notifications.');
    return false;
  }

  try {
    // Converti chat_id a numero se possibile
    const parsedChatId = isNaN(Number(chatId)) ? chatId : Number(chatId);
    
    console.log(`📤 Sending message to chat: ${parsedChatId}`);

    const keyboard = {
      inline_keyboard: [[{ text: "Open on itch.io", url}]],
    };
    await axios.get(
      `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${
        parsedChatId
      }&text=${message}&reply_markup=${JSON.stringify(keyboard)}&parse_mode=HTML`
    );
    return true;
  } catch (error) {
    console.error('❌ Failed to send Telegram message');
    if (axios.isAxiosError(error)) {
      console.error(`   Status: ${error.response?.status}`);
      console.error(`   Error: ${JSON.stringify(error.response?.data)}`);
    } else {
      console.error(`   ${error instanceof Error ? error.message : String(error)}`);
    }
    return false;
  }
}
