import type { APIRoute } from 'astro';
import { monogramSvg } from '../lib/icon';

export const GET: APIRoute = () => new Response(monogramSvg(64), { headers: { 'Content-Type': 'image/svg+xml' } });
