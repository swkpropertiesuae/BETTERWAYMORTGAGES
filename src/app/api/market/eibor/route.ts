import { EIBOR_SOURCE, fetchEiborHistory } from '@/lib/eibor';
import snapshot from '@/data/eibor-snapshot.json';
export const dynamic = 'force-dynamic';
export const maxDuration = 20;
export async function GET() {
  try {
    // Data endpoint first, then the public rates page (same payload) if the endpoint refuses.
    const history = await fetchEiborHistory({ next: { revalidate: 3600 } }, 8000);
    const latest = history[history.length - 1];
    const stale = Date.now() - Date.parse(latest.date) > 7 * 86400000;
    return Response.json({ status:stale?'stale':'current', source:EIBOR_SOURCE, retrievedAt:new Date().toISOString(), latest, history }, { headers:{ 'Cache-Control':'public, s-maxage=300, stale-while-revalidate=3600', 'X-Content-Type-Options':'nosniff' } });
  } catch {
    // An old, dated public fixing remains visible; it is never relabelled live on failure.
    return Response.json({ ...snapshot, status:'cached', warning:'The public source is temporarily unavailable. Showing the dated verified snapshot.' }, { headers:{ 'Cache-Control':'public, s-maxage=60', 'X-Content-Type-Options':'nosniff' } });
  }
}
