// www.cryndal.xyz is a second entrance to the same site. Send it to the
// canonical host so shared links, search results and analytics all agree.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.cryndal.xyz") {
    url.hostname = "cryndal.xyz";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
