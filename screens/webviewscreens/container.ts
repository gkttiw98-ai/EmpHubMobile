import React from "react";
import { Platform, StatusBar } from "react-native";
import Orientation from "react-native-orientation-locker";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CookieManager from "@preeternal/react-native-cookie-manager";

const WEBVIEW_COOKIES_KEY = "webview_session_cookies";

// Chrome-like user agent strings to prevent SharePoint (and other M365 sites)
// from detecting the WebView and restricting social features (like, comment).
const CHROME_USER_AGENT_ANDROID =
  "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const CHROME_USER_AGENT_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/124.0.0.0 Mobile/15E148 Safari/604.1";

const userAgent =
  Platform.OS === "android" ? CHROME_USER_AGENT_ANDROID : CHROME_USER_AGENT_IOS;

const useWebViewScreen = () => {
  const navigation = useNavigation();
  const route = useRoute()?.params as UseRouteTypes;
  const [loading, setLoading] = React.useState(true);
  const [hideBar, setHideBar] = React.useState(false);
  const [cookiesReady, setCookiesReady] = React.useState(false);
  const taviLoadCompletedRef = React.useRef(false);

  const uri = route?.info?.webViewUrl;
  const orientationChecker = uri && uri?.includes("embed.aspx");
  const isTaviScreen = route?.info?.title?.toLocaleLowerCase() === "tavi";

  // Restore persisted session cookies into WKWebView before the first load
  React.useEffect(() => {
    const restoreCookies = async () => {
      try {
        const saved = await AsyncStorage.getItem(WEBVIEW_COOKIES_KEY);
        if (saved) {
          const cookies = JSON.parse(saved) as Record<string, SavedCookie>;
          await Promise.all(
            Object.values(cookies).map((cookie) => {
              const domain = (cookie.domain ?? "").replace(/^\./, "");
              if (!domain) return Promise.resolve();
              return CookieManager.set(`https://${domain}`, cookie, true);
            }),
          );
        }
      } catch (_) {
        // silently fail — user will go through normal auth
      } finally {
        setCookiesReady(true);
      }
    };
    restoreCookies();
  }, []);

  const onLeftIconPress = () => {
    navigation.goBack();
  };

  const onLoadEnd = async () => {
    setLoading(false);
    if (isTaviScreen) {
      taviLoadCompletedRef.current = true;
    }
    // Persist all WKWebView session cookies so they survive app kills
    try {
      const cookies = await CookieManager.getAll(true);
      await AsyncStorage.setItem(WEBVIEW_COOKIES_KEY, JSON.stringify(cookies));
    } catch (_) {
      // silently fail
    }
  };

  const onLoadStart = () => {
    if (isTaviScreen && taviLoadCompletedRef.current) {
      return;
    }
    setLoading(true);
  };

  const goBackFromVideoPlayer = () => {
    setHideBar((prev) => !prev);
  };

  React.useEffect(() => {
    if (orientationChecker) {
      Orientation.unlockAllOrientations();
      StatusBar.setHidden(true, "fade");
    }

    return () => {
      Orientation.lockToPortrait();
      StatusBar.setHidden(false, "fade");
    };
  }, [uri]);

  React.useEffect(() => {
    taviLoadCompletedRef.current = false;
    setLoading(true);
  }, [uri]);

  return {
    uri,
    route,
    hideBar,
    loading,
    userAgent,
    cookiesReady,
    onLoadEnd,
    onLoadStart,
    onLeftIconPress,
    orientationChecker,
    goBackFromVideoPlayer,
  };
};

export default useWebViewScreen;
