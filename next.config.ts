import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // permite probar el servidor de desarrollo desde el móvil en la red local
  allowedDevOrigins: ["192.168.*.*", "172.*.*.*", "10.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  // /player/90, /player/180, /player/270: el mismo player, rotado (pantallas en vertical)
  rewrites() {
    return [{ source: "/player/:rot(0|90|180|270)", destination: "/player" }];
  },
};

export default nextConfig;
