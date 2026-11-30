// Same-origin mount (2026-11-30). The site calls this Worker at https://titanos.tech/api/portal/* so the browser never needs a
// CORS header: a titanos.tech zone header rule strips access-control-allow-origin from every response, which broke the
// cross-origin calls. unmount() drops the prefix; any other path (the custom-domain host) passes through unchanged.
export const MOUNT = "/api/portal";
export function unmount(req: Request, prefix: string = MOUNT): Request {
  const u = new URL(req.url);
  if (u.pathname !== prefix && !u.pathname.startsWith(prefix + "/")) return req;
  u.pathname = u.pathname.slice(prefix.length) || "/";
  return new Request(u.toString(), req);
}
