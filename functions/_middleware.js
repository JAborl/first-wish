export function onRequest({request,next}) {
  const url = new URL(request.url);
  if (/^\/(popup|wish|star|hollow|puppy)\/?$/.test(url.pathname) && url.searchParams.has('v')) {
    url.pathname = url.pathname.replace(/\/?$/, '/legacy');
    return Response.redirect(url.href, 302);
  }
  return next();
}
