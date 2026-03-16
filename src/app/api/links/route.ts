import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { extractUserIdFromToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const userId = extractUserIdFromToken(request);

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const links = await prisma.itchLink.findMany({
      where: { userId },
      include: {
        searchTerms: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(links);
  } catch (error) {
    console.error('Error fetching links:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = extractUserIdFromToken(request);

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { url, searchTerms } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    if (!Array.isArray(searchTerms) || searchTerms.length === 0) {
      return NextResponse.json(
        { error: 'At least one search term is required' },
        { status: 400 }
      );
    }

    const link = await prisma.itchLink.create({
      data: {
        url,
        userId,
        searchTerms: {
          create: searchTerms.map((term: string) => ({ term })),
        },
      },
      include: {
        searchTerms: true,
      },
    });

    return NextResponse.json(link, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating link:', error);
    
    if (error instanceof Error && error.message.includes('Unique constraint failed')) {
      return NextResponse.json(
        { error: 'This link already exists for your account' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

