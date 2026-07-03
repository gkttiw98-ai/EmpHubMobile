import React from "react";
import { getApiCall } from "../../api/authRequest";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

export const useHomeContainer = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation<any>();
  const [refreshKey, setRefreshKey] = React.useState(0);
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const isBottomSheetOpenRef = React.useRef(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const [whichSection, setWhichSection] = React.useState("link");

  const setBottomSheetOpen = (isOpen: boolean) => {
    isBottomSheetOpenRef.current = isOpen;
  };
  const [info, setInfo] = React.useState({ photoUrl: null, name: "" });
  const [outlookInfo, setOutlookInfo] = React.useState({ sub: "", body: "" });

  const getProfilePhoto = () => {
    getApiCall("/api/v1/me/photo")
      .then(
        (response) => {
          const status = `${response?.data?.split(" ")?.[0]}_${
            response?.data?.split(" ")?.[1]
          }`.toLocaleUpperCase();

          console.log("response photo", response?.data?.data);

          setInfo((prev) => ({
            ...prev,
            photoUrl: status !== "NO_IMAGE" ? response?.data : null,
          }));
        },
        (error) => {
          console.log("error inside getNews", error);
        },
      )
      .finally(() => {});
  };

  console.log("photo", info);

  const userInfo = async () => {
    try {
      const result: any = await AsyncStorage.getItem("account");
      console.log("asyncstorage", JSON.parse(result));
      setInfo((prev) => ({ ...prev, name: JSON.parse(result)?.claims?.name }));
    } catch (error) {
      console.log("error inside userinfo", error);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setRefreshKey((prev) => prev + 1);

      await Promise.all([userInfo(), getProfilePhoto()]);
    } finally {
      setRefreshing(false);
    }
  };
  const navigatingTo = () => {
    navigation.navigate("PopularSearches");
  };

  React.useEffect(() => {
    userInfo();
    getProfilePhoto();
  }, [isFocused]);

  const shareOption = (info: { title: string; webUrl: string }) => {
    setBottomSheetOpen(true);
    console.log("infomationinsideshareoption", info);
    setOutlookInfo({ sub: info?.title, body: info?.webUrl });
    BottomSheetManager.open(bottomSheetRef.current);
    bottomSheetRef.current?.present();
  };

  const onCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
    setBottomSheetOpen(false);
    BottomSheetManager.currentSheet = null;
  };

  const onBottomSheetDismiss = () => {
    setBottomSheetOpen(false);
  };

  const onBottomSheetChange = (index: number) => {
    if (index >= 0) {
      setBottomSheetOpen(true);
    }
  };

  return {
    info,
    navigation,
    refreshing,
    refreshKey,
    shareOption,
    outlookInfo,
    navigatingTo,
    whichSection,
    handleRefresh,
    bottomSheetRef,
    setWhichSection,
    onCloseBottomSheet,
    onBottomSheetChange,
    onBottomSheetDismiss,
  };
};
