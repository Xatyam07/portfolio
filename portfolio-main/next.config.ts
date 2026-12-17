import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/Satyam_Mishra_Resume.pdf",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Satyam_Mishra_Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
