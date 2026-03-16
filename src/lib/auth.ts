import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './jwt';

/**
 * Estrae il token JWT dall'header Authorization
 * e lo verifica, aggiungendo l'userId agli headers
 */
export function extractUserIdFromToken(request: NextRequest): number | null {
  const authHeader = request.headers.get('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const token = authHeader.substring(7); // Rimuove "Bearer "
  const payload = verifyToken(token);
  
  return payload?.userId || null;
}

/**
 * Middleware che aggiunge x-user-id agli headers se il token è valido
 */
export function withAuth(handler: (request: NextRequest) => Promise<NextResponse>) {
  return async (request: NextRequest) => {
    const userId = extractUserIdFromToken(request);
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Crea una nuova richiesta con l'header x-user-id aggiunto
    const newHeaders = new Headers(request.headers);
    newHeaders.set('x-user-id', String(userId));
    
    const newRequest = new NextRequest(request, {
      headers: newHeaders,
    });
    
    return handler(newRequest);
  };
}
