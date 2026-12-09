// Sends www.structuralvacancy.com to structuralvacancy.com with a permanent redirect,
// keeping the path and query. The bare domain is the one address used in canonical
// tags, share tags and the sitemap. Every other request passes straight through.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === "www.structuralvacancy.com") {
    url.hostname = "structuralvacancy.com";
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
