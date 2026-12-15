import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // permite probar el servidor de desarrollo desde el móvil en la red local
  allowedDevOrigins: ["192.168.*.*", "172.*.*.*", "10.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  // versión publicada: el player la compara con la del servidor y se recarga solo si hay una nueva
  env: {
    APP_VERSION: process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "dev",
  },
  // /player/90, /player/180, /player/270: el mismo player, rotado (pantallas en vertical)
  rewrites() {
    return [{ source: "/player/:rot(0|90|180|270)", destination: "/player" }];
  },
};

export default nextConfig;
