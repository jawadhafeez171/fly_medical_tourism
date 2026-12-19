import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
