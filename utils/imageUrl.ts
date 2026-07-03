import Config from "react-native-config";

export const isSvgUri = (uri?: string): boolean => {
  if (!uri) return false;
  try {
    const decoded = decodeURIComponent(uri).toLowerCase();
    return decoded.includes(".svg");
  } catch {
    return uri.toLowerCase().includes(".svg");
  }
};

export const buildImageProxyUrl = (
  proxyPath?: string | null,
): string | undefined => {
  if (!proxyPath || proxyPath === "-" || proxyPath === "undefined") {
    return undefined;
  }
  if (proxyPath.startsWith("http://") || proxyPath.startsWith("https://")) {
    return proxyPath;
  }
  const base = (Config.API_URL ?? "").replace(/\/$/, "");
  if (!base) return undefined;
  const path = proxyPath.startsWith("/") ? proxyPath : `/${proxyPath}`;
  return `${base}${path}`;
};
