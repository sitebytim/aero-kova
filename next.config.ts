import type { NextConfig } from "next";
const raw = (process.env.STATIC_BASE_PATH || "").trim().replace(/\/+$/, "");
const basePath = raw && raw !== "/" ? (raw.startsWith("/") ? raw : `/${raw}`) : undefined;
const nextConfig: NextConfig = { ...(basePath ? { basePath } : {}), trailingSlash: true };
export default nextConfig;
