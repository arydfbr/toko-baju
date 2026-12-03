import { CONFIG, json, releaseExpired, priceFor, isPO, poOpen, ensurePOVariants } from "../../lib/shared.js";

// GET /api/store — info produk + stok terkini (ready stock) + info pre-order
export async function onRequestGet({ env }) {
  await releaseExpired(env.DB);
  if (CONFIG.preorder?.enabled) await ensurePOVariants(env.DB);
  const { results } = await env.DB.prepare("SELECT id, color, size, stock FROM variants ORDER BY sort").all();
  const ready = results.filter((v) => !isPO(v.id)).map((v) => ({ ...v, price: priceFor(v.size) }));
  const po = results
    .filter((v) => isPO(v.id))
    .map(({ id, color, size }) => ({ id, color, size, price: CONFIG.preorder.price }));
  return json({
    config: CONFIG,
    variants: ready,
    preorder: CONFIG.preorder?.enabled ? { ...CONFIG.preorder, open: poOpen(), variants: po } : null,
  });
}
