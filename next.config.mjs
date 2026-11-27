/** @type {import('next').NextConfig} */
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  basePath,
  poweredByHeader: false,
  trailingSlash: true,
  ...(staticExport
    ? { output: "export" }
    : {
        async redirects() {
          return [
            {
              source: "/Misagh%20Khateri.pdf",
              destination: "/misagh-khateri-cv.pdf",
              permanent: true,
            },
            {
              source: "/sitemap-0.xml",
              destination: "/sitemap.xml",
              permanent: true,
            },
            {
              source: "/preview.png",
              destination: "/og-image.jpg",
              permanent: true,
            },
          ];
        },
        async headers() {
          return [
            {
              source: "/misagh-khateri-cv.pdf",
              headers: [{ key: "X-Robots-Tag", value: "noindex" }],
            },
          ];
        },
      }),
};

export default nextConfig;
