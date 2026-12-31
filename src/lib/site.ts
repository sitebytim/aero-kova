const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = (configured || "https://sitebytim.github.io/aero-kova").replace(/\/+$/, "");
export const STATIC_BASE_PATH = (process.env.NEXT_PUBLIC_STATIC_BASE_PATH || "").replace(/\/+$/, "");
export function assetPath(path: string) { return `${STATIC_BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`; }
