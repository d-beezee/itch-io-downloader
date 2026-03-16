import { prisma } from '@/lib/prisma';
import { hasCommunityCopies } from '@/lib/scraper';
import { sendTelegramMessage } from '@/lib/telegram';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Proteggi questo endpoint con una chiave segreta
  const secret = request.headers.get('x-cron-secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const links = await prisma.itchLink.findMany({
      include: {
        searchTerms: true,
      },
    });

    let checkedCount = 0;
    let foundCount = 0;

    for (const link of links) {
      try {
        // Controlla se ci sono copie disponibili
        const hasCopies = await hasCommunityCopies(link.url);
        
        if (hasCopies) {
          const message = `
🎉 Found on ${link.url}`;

            await sendTelegramMessage(message, link.url);
            await prisma.itchLink.delete({
              where: { id: link.id },
            });
            foundCount++;
        }


        checkedCount++;
      } catch (error) {
        console.error(`Error checking link ${link.url}:`, error);
      }
    }

    return NextResponse.json({
      success: true,
      checkedCount,
      foundCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in check job:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
