import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import React from "react";
import { AppState, ScrollView } from "react-native";
import { useScrollDepthTracking } from "../../utils/useScrollDepthTracking";
import { logEvent } from "../../utils/firebase";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

export const useNewsContainer = () => {
  const isFocused = useIsFocused();
  const scrollRef = React.useRef<ScrollView>(null);
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const isBottomSheetOpenRef = React.useRef(false);
  const [outlookInfo, setOutlookInfo] = React.useState({ sub: "", body: "" });
  const [refreshing, setRefreshing] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(0);

  const setBottomSheetOpen = (isOpen: boolean) => {
    isBottomSheetOpenRef.current = isOpen;
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshKey((prev) => prev + 1);
    setRefreshing(false);
  };

  React.useEffect(() => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [isFocused]);

  const shareOption = (info: { title: string; webUrl: string }) => {
    console.log("infomationinsideshareoption", info);
    setOutlookInfo({ sub: info?.title, body: info?.webUrl });
    setBottomSheetOpen(true);
    bottomSheetRef.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const onCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
    BottomSheetManager.currentSheet = null;
    setBottomSheetOpen(false);
  };

  const onBottomSheetDismiss = () => {
    setBottomSheetOpen(false);
  };

  const onBottomSheetChange = (index: number) => {
    if (index >= 0) {
      setBottomSheetOpen(true);
    }
  };

  React.useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (
        nextState === "background" ||
        nextState === "inactive" ||
        nextState === "active"
      ) {
        bottomSheetRef.current?.close();
        setBottomSheetOpen(false);
      }
    });

    return () => subscription.remove();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      return () => bottomSheetRef.current?.close();
    }, []),
  );

  const { handleScroll } = useScrollDepthTracking({
    thresholds: [50, 90],
    onThresholdCross: async ({ depth, direction }) => {
      if (direction === "down") {
        await logEvent("news_page_scroll", {
          scroll_depth: `${depth}%`,
        });
      }
    },
  });

  return {
    scrollRef,
    outlookInfo,
    shareOption,
    bottomSheetRef,
    onCloseBottomSheet,
    onBottomSheetDismiss,
    onBottomSheetChange,
    refreshing,
    handleRefresh,
    refreshKey,
    handleScroll,
  };
};
