// robots.txt je Adresse, damit der Verweis auf die passende Sitemap zeigt
export default defineEventHandler((event) => {
  const { origin } = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  setHeader(event, "Content-Type", "text/plain; charset=utf-8");
  return `User-Agent: *\nDisallow:\n\nSitemap: ${origin}/sitemap.xml\n`;
});
