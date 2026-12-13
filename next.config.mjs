/** @type {import('next').NextConfig} */
import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from '@payloadcms/next/withPayload'
const nextConfig = {
  /* config options here */
  // Work around Payload 3.94.x resetting unsaved admin form state in development.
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

