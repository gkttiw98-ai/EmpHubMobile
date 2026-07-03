interface RouteParamsTypes {
  title: string;
  webViewUrl: string;
}

interface UseRouteTypes {
  info: RouteParamsTypes;
}

interface SavedCookie {
  name: string;
  value: string;
  domain?: string;
  path?: string;
  secure?: boolean;
  httpOnly?: boolean;
  expires?: string;
  version?: string;
}
