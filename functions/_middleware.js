// Serve the Al Ajlan Tower dashboard on alajlan.pmoplanner.com from /alajlan/
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.hostname.startsWith('alajlan.') && !url.pathname.startsWith('/alajlan/')) {
    url.pathname = '/alajlan' + (url.pathname === '/' ? '/' : url.pathname);
    return env.ASSETS.fetch(new Request(url.toString(), request));
  }
  return next();
}
