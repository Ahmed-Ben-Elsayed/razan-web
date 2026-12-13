/** @type {import('next').NextConfig} */
import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from '@payloadcms/next/withPayload'
const nextConfig = {
  /* config options here */
  reactStrictMode: false,
  reactCompiler: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();


export default withNextIntl(withPayload(nextConfig))

