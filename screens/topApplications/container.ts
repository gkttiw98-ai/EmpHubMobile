import React from "react";
import { TopAppItem } from "./@types";
import { endpoints } from "../../api/endpoints";
import { Animated, Linking } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { getApiCall, patchApiCall, postApiCall } from "../../api/authRequest";
import { logEvent } from "../../utils/firebase";

export const useTopApplications = () => {
  const currentValue = React.useRef(0);
  const navigation = useNavigation<any>();
  const [isLoading, setIsLoading] = React.useState(true);
  const [currIdx, setCurrIdx] = React.useState<number>(0);
  const [apps, setApps] = React.useState<TopAppItem[]>([]);
  const [itemLoading, setItemLoading] = React.useState(false);
  const spinValue = React.useRef(new Animated.Value(0)).current;
  const initialOrderRef = React.useRef<Map<string, number>>(new Map());
  const spinAnim = React.useRef<Animated.CompositeAnimation | null>(null);

  spinValue?.addListener(({ value }) => {
    currentValue.current = value;
  });

  const startSpinning = () => {
    spinValue.setValue(0);

    spinAnim.current = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    );

    spinAnim.current.start();
  };

  const stopSpinning = () => {
    spinAnim.current?.stop();

    const remaining = 1 - currentValue.current;

    Animated.timing(spinValue, {
      toValue: 1,
      duration: remaining * 500,
      useNativeDriver: true,
    }).start(() => {
      spinValue.setValue(0);
    });
  };

  const rotate = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const groupRank = (item: TopAppItem) => {
    if (item?.default) return 0;
    if (item?.isStarred) return 1;
    return 2;
  };

  const sortWithOrderMap = (
    list: TopAppItem[],
    orderMap: Map<string, number>,
  ) =>
    [...list].sort((a, b) => {
      const groupDiff = groupRank(a) - groupRank(b);
      if (groupDiff !== 0) return groupDiff;
      return (
        (orderMap.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
        (orderMap.get(b.id) ?? Number.MAX_SAFE_INTEGER)
      );
    });

  const fetchAppImages = async (list: TopAppItem[]) => {
    const payload = (list ?? [])?.map((item) => ({
      appIconUrl: item?.appIconUrl,
      appIconName: item?.title,
    }));

    const response = await postApiCall<
      { appIconUrl: string; appIconName: string }[]
    >(endpoints.topApplicationsImages, payload);

    const images = Array.isArray(response?.data) ? response.data : [];
    const imageMap = new Map(
      images.map((img) => [img.appIconName, img.appIconUrl]),
    );

    return list.map((item) => ({
      ...item,
      appIconUrl: imageMap?.get(item.title) ?? item.appIconUrl,
    }));
  };

  const fetchTopApplications = async () => {
    try {
      const response = await getApiCall<TopAppItem[]>(
        endpoints.topApplications,
      );
      const list = Array.isArray(response?.data) ? response.data : [];

      const listWithResolvedIcons = await fetchAppImages(list);
      const apiOrder = new Map(
        listWithResolvedIcons.map((item, i) => [item.id, i]),
      );
      const sorted = sortWithOrderMap(listWithResolvedIcons, apiOrder);

      initialOrderRef.current.clear();
      sorted.forEach((item, i) => initialOrderRef.current.set(item.id, i));
      setApps(sorted);
    } catch {
      initialOrderRef.current.clear();
      setApps([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStar = async (app: TopAppItem) => {
    setItemLoading(true);
    startSpinning();
    if (app.default) return;
    const nextIsStarred = !app.isStarred;
    if (nextIsStarred) {
      await logEvent("app_favorite_add", {
        app_name: app.title,
      });
    } else {
      await logEvent("app_favorite_remove", {
        app_name: app.title,
      });
    }
    try {
      await patchApiCall(endpoints.toggleTopApplicationStar, {
        id: app.id,
        isStarred: nextIsStarred,
      });
      setApps((prev) =>
        sortWithOrderMap(
          prev.map((item) =>
            item.id === app.id ? { ...item, isStarred: nextIsStarred } : item,
          ),
          initialOrderRef.current,
        ),
      );
    } catch (error) {
      console.log("top applications star toggle failed:", error);
    } finally {
      stopSpinning();
      setItemLoading(false);
    }
  };

  const goBack = () => navigation.goBack();

  const navigateToPopularSearches = () => {
    navigation.navigate("PopularSearches");
  };

  React.useEffect(() => {
    fetchTopApplications();
  }, []);

  const checkDeepLinking = async (item: {
    title: string;
    appUrl: string;
    deeplink: string;
  }) => {
    console.log("item inside checkDeepLinking", item);
    await logEvent("app_launch_click", {
      app_name: item?.title,
      app_category: "Employee",
    });
    if (!item?.deeplink) {
      navigation.navigate("WebView", {
        info: { title: item?.title, webViewUrl: item?.appUrl },
      });
      return;
    }
    if (item?.appUrl) {
      try {
        const supported = await Linking.canOpenURL(item?.appUrl);
        if (supported) {
          await Linking.openURL(item?.appUrl);
          return;
        }
      } catch (e) {
        console.log("Error opening URL:", e);
      }
    }
  };

  return {
    apps,
    goBack,
    rotate,
    currIdx,
    isLoading,
    setCurrIdx,
    navigation,
    itemLoading,
    handleToggleStar,
    checkDeepLinking,
    fetchTopApplications,
    navigateToPopularSearches,
  };
};
