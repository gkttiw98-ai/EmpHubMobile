import { useCallback, useEffect, useRef, useState } from "react";
import { Image } from "react-native";

import { isSvgUri } from "../utils/imageUrl";

const LOAD_TIMEOUT_MS = 12000;

export const useRemoteImageLoad = (
  primaryUri?: string,
  fallbackUri?: string,
  props?: any,
) => {
  const [displayUri, setDisplayUri] = useState(primaryUri);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(!primaryUri);
  const [fallbackTried, setFallbackTried] = useState(false);
  const loadGenRef = useRef(0);
  const loadedRef = useRef(false);

  const tryFallback = useCallback(() => {
    if (fallbackTried || !fallbackUri || displayUri === fallbackUri) {
      setFailed(true);
      setLoading(false);
      return false;
    }
    setFallbackTried(true);
    setDisplayUri(fallbackUri);
    console.log(
      "on fallback case imagepROXY",
      props?.index,
      fallbackUri,
      primaryUri,
    );
    return true;
  }, [displayUri, fallbackTried, fallbackUri]);

  useEffect(() => {
    setDisplayUri(primaryUri);
    setFallbackTried(false);
    setFailed(!primaryUri);
  }, [primaryUri]);

  useEffect(() => {
    const uri = displayUri;
    if (!uri || failed) {
      setLoading(false);
      return;
    }

    const gen = ++loadGenRef.current;
    loadedRef.current = false;
    setLoading(true);

    if (isSvgUri(uri)) {
      const timeout = setTimeout(() => {
        if (gen === loadGenRef.current) {
          setLoading(false);
        }
      }, LOAD_TIMEOUT_MS);
      return () => clearTimeout(timeout);
    }

    let cancelled = false;

    // Image.getSize(
    //   uri,
    //   () => {
    //     if (!cancelled && gen === loadGenRef.current) {
    //       setLoading(false);
    //     }
    //   },
    //   () => {
    //     if (cancelled || gen !== loadGenRef.current) {
    //       return;
    //     }
    //     if (loadedRef.current) {
    //       setLoading(false);
    //       return;
    //     }
    //     if (!fallbackTried && fallbackUri && uri !== fallbackUri) {
    //       setFallbackTried(true);
    //       setDisplayUri(fallbackUri);
    //       return;
    //     }
    //     setFailed(true);
    //     setLoading(false);
    //   },
    // );

    const timeout = setTimeout(() => {
      if (!cancelled && gen === loadGenRef.current) {
        setLoading(false);
      }
    }, LOAD_TIMEOUT_MS);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [displayUri, failed, fallbackTried, fallbackUri]);

  const onImageLoad = useCallback(() => {
    loadedRef.current = true;
    setLoading(false);
  }, []);

  const onImageError = useCallback(() => {
    if (!tryFallback()) {
      setFailed(true);
      setLoading(false);
    }
  }, [tryFallback]);

  return {
    displayUri,
    loading,
    failed,
    isSvg: isSvgUri(displayUri),
    onImageLoad,
    onImageError,
  };
};
