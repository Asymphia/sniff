import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  agentRules: false,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css"
      }
    }
  },
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${ process.env.API_INTERNAL_URL }/:path*`,
      }
    ]
  }
}

console.log("API_INTERNAL_URL:", process.env.API_INTERNAL_URL)

export default nextConfig
