export default function manifest() {
  return {
    name: "The Valmont Hotel",
    short_name: "The Valmont",
    description:
      "Timeless European elegance with panoramic highland mountain views.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F5",
    theme_color: "#7A1F2B",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
