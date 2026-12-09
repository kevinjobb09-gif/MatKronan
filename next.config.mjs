/** @type {import('next').NextConfig} */
// Recept med status "utkast" syns bara i förhandsvisningar (Netlify branch/deploy
// previews och lokalt), aldrig på matkronan.se.
const ctx = process.env.CONTEXT;
const visaUtkast = ctx ? ctx !== "production" : process.env.NODE_ENV !== "production";

const nextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_VISA_UTKAST: visaUtkast ? "1" : "0" },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};
export default nextConfig;
