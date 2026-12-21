export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://thevalmonthotel.com";
  const routes = [
    "",
    "/booking",
    "/rooms",
    "/offers",
    "/dining",
    "/meetings",
    "/facilities",
    "/gallery",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.85,
  }));
}
