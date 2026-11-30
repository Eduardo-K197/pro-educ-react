import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';

// ----------------------------------------------------------------------
// Vídeos e capas dos tutoriais (Central de Ajuda) lidos do disco em tempo de execução:
// arquivos enviados depois do build (public/docs) também são servidos, com Range para o player;
// o que já foi para o R2 é redirecionado para a API (link assinado).

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Pasta de chegada dos vídeos fora do public (o Next memoriza o public no start).
const ROOT = process.env.DOCS_MEDIA_DIR || path.join(process.cwd(), 'public', 'docs');
const TYPES: Record<string, string> = { '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.vtt': 'text/vtt' };

export async function GET(request: Request, { params }: { params: { path: string[] } }) {
  const rel = (params.path ?? []).join('/');
  const file = path.normalize(path.join(ROOT, rel));
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!file.startsWith(ROOT + path.sep) || !type) return new Response('Não encontrado', { status: 404 });

  let stat: fs.Stats;
  try {
    stat = await fs.promises.stat(file);
    if (!stat.isFile()) throw new Error('not file');
  } catch {
    // Já enviado ao R2 (o servidor não guarda cópia): a API devolve um link assinado.
    const api = (process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '');
    if (api && /^(videos|comparacao)\/[a-z0-9][a-z0-9-]{0,120}\.(mp4|jpg|json|vtt)$/.test(rel)) {
      return Response.redirect(`${api}/docs-media/${rel}`, 302);
    }
    return new Response('Não encontrado', { status: 404 });
  }

  const headers: Record<string, string> = {
    'Content-Type': type,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
    'Last-Modified': stat.mtime.toUTCString(),
  };
  const range = request.headers.get('range');
  const match = range?.match(/bytes=(\d*)-(\d*)/);
  if (match) {
    let start = match[1] ? Number(match[1]) : 0;
    let end = match[2] ? Number(match[2]) : stat.size - 1;
    if (!match[1] && match[2]) {
      start = Math.max(0, stat.size - Number(match[2]));
      end = stat.size - 1;
    }
    if (start >= stat.size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${stat.size}` } });
    }
    end = Math.min(end, stat.size - 1);
    const stream = Readable.toWeb(fs.createReadStream(file, { start, end })) as ReadableStream;
    return new Response(stream, {
      status: 206,
      headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': String(end - start + 1) },
    });
  }
  const stream = Readable.toWeb(fs.createReadStream(file)) as ReadableStream;
  return new Response(stream, { status: 200, headers: { ...headers, 'Content-Length': String(stat.size) } });
}

export async function HEAD(request: Request, ctx: { params: { path: string[] } }) {
  const res = await GET(request, ctx);
  return new Response(null, { status: res.status, headers: res.headers });
}
