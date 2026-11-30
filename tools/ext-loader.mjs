// Lets plain Node resolve the app's extensionless relative imports (tools only).
import { register } from 'node:module';
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  try { return await next(spec, ctx); } catch (e) {
    if ((spec.startsWith('.') || spec.startsWith('/')) && !spec.endsWith('.js')) return next(spec + '.js', ctx);
    throw e;
  }
}`));
