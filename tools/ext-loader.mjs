// Lets plain Node resolve the app's extensionless relative imports (tools only).
import { register } from 'node:module';
register('data:text/javascript,' + encodeURIComponent(`
const ROOT = ${JSON.stringify(new URL('../src/', import.meta.url).href)};
export async function resolve(spec, ctx, next) {
  if (spec.startsWith('@/')) {
    const base = ROOT + spec.slice(2);
    if (spec.endsWith('.js')) spec = base;
    else { try { return await next(base + '.js', ctx); } catch { spec = base + '/index.js'; } }
  }
  try { return await next(spec, ctx); } catch (e) {
    if ((spec.startsWith('.') || spec.startsWith('/')) && !spec.endsWith('.js')) return next(spec + '.js', ctx);
    throw e;
  }
}`));
