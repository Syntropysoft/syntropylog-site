import type { NextRequest } from 'next/server';

/**
 * Callback OAuth de la app de Mercado Libre de stockflow (`Stockflowimporter`).
 *
 * Mercado Libre solo acepta un `redirect_uri` https, y stockflow no tiene dominio público:
 * esta ruta reenvía con un 302 a la dirección de stockflow. Como el navegador sigue el 302,
 * en local alcanza con `http://localhost:5243/ml/callback`, sin túnel.
 *
 * - El destino es fijo, de `STOCKFLOW_ML_CALLBACK_URL`; nunca sale de un parámetro (no es una
 *   redirección abierta).
 * - Pasa solo `code`, `state` y `error`. El `code` sin el verificador PKCE, que vive en
 *   stockflow, no alcanza para pedir tokens.
 * - No loguea nada: la URL lleva el código de autorización.
 */
const DESTINO_POR_DEFECTO = 'http://localhost:5243/ml/callback';
const PARAMETROS = ['code', 'state', 'error'] as const;

const SIN_CACHE = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };

export const dynamic = 'force-dynamic';

function destinoValido(valor: string): URL | null {
  if (!URL.canParse(valor)) return null;
  const url = new URL(valor);
  return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
}

function reenvio(destino: URL, recibidos: URLSearchParams): URL {
  const url = new URL(destino);
  url.search = '';
  PARAMETROS.filter((p) => recibidos.has(p)).forEach((p) =>
    url.searchParams.set(p, recibidos.get(p) ?? ''),
  );
  return url;
}

export function GET(request: NextRequest): Response {
  const destino = destinoValido(process.env.STOCKFLOW_ML_CALLBACK_URL || DESTINO_POR_DEFECTO);
  if (!destino) return new Response(null, { status: 500, headers: SIN_CACHE });

  const location = reenvio(destino, request.nextUrl.searchParams).toString();
  return new Response(null, { status: 302, headers: { ...SIN_CACHE, Location: location } });
}
