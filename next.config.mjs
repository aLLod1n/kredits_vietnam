/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "images.unsplash.com",
      "s3.eu-north-1.amazonaws.com",
      "vyborzayma.kz",
      "izaim.kz",
      "bank.kz",
      "finlite.kz",
      "static.tildacdn.com",
      "expressloans.tech",
      "gozaym.kz",
      "soszaim.kz",
      "fincash.kz",
      "mobilezaim.kz",
      "lemonza.kz",
      "cashoff.pro",
      "takemoney.kz",
      "easycash.kz",
      "finpug.kz",
      "finloo.kz",
      "www.daikredit.kz",
      "tengeplus.kz",
      "crezu.kz",
      "credithero.kz",
      "finapps.kz",
      "credy.kz",
      "binixo.kz",
      "cdn.finanso.com"
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
