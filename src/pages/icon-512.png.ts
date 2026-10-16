import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { monogramSvg } from '../lib/icon';

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(monogramSvg(512, { rounded: false }))).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
