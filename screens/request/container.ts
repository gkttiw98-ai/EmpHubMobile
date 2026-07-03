import React from "react";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { BottomSheetModal } from "@gorhom/bottom-sheet";
import { logEvent } from "../../utils/firebase";
import Config from "react-native-config";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

export const useRequestsContainer = () => {
  const route = useRoute();
  const isFocused = useIsFocused();
  const navigation = useNavigation<any>();
  const infoSheetRef = React.useRef<BottomSheetModal>(null);
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const [isInfoSheetOpen, setIsInfoSheetOpen] = React.useState(false);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = React.useState(false);
  const [pressedItem, setPressedItem] = React.useState({});
  const [loader, setLoader] = React.useState<boolean>(true);
  const [refreshing, setRefreshing] = React.useState<boolean>(false);
  const [selectedTab, setSelectedTab] = React.useState<number>(
    route?.params?.approval ? 1 : 0,
  );
  const headline = selectedTab === 0 ? "My requests" : "Approvals";
  const [hotReload, setHotReload] = React.useState<boolean>(false);
  const [data, setData] = React.useState({ request: [], approval: [] });
  const [topTab, setTopTab] = React.useState([
    { title: `My requests`, active: true },
    { title: `Approvals`, active: false },
  ]);

  React.useEffect(() => {
    console.log(
      "value route?.params?.approval ? 1 : 0",
      route?.params?.approval ? 1 : 0,
    );
    setSelectedTab(route?.params?.approval ? 1 : 0);
  }, [isFocused]);

  console.log("value selectedTab", selectedTab);

  console.log("routerouteroute", route?.params);

  const description = `View and track your ${
    selectedTab == 0 ? "requests" : "approvals"
  } here.`;

  const fetchData = () => {
    return Promise.allSettled([
      getApiCall(endpoints.approval),
      getApiCall(endpoints.myRequest),
    ])
      .then((res) => {
        console.log("response inside approval", res);
        setData({
          approval: res?.[0]?.value?.data,
          request: res?.[1]?.value?.data,
        });
      })
      .catch(() => {})
      .finally(() => {
        setLoader(false);
      });
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchData();
    } finally {
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [hotReload]);

  React.useEffect(() => {
    console.log("routeinside", route);
    setTopTab((prev) => {
      const updated = [...prev];

      if (selectedTab === 0) {
        updated[0] = {
          ...updated[0],
          title: `My requests (${
            data?.request?.length > 99 ? "100+" : data?.request?.length ?? 0
          })`,
          active: true,
        };

        updated[1] = {
          ...updated[1],
          active: false,
        };

        return updated;
      } else {
        updated[1] = {
          ...updated[1],
          title: `Approvals (${
            data?.approval?.length > 99 ? "100+" : data?.approval?.length ?? 0
          })`,
          active: true,
        };

        updated[0] = {
          ...updated[0],
          active: false,
        };
        return updated;
      }
    });
  }, [data?.request?.length, data?.approval?.length, isFocused, selectedTab]);

  console.log("updated state for toptab", topTab);

  const getCurrentTab = (tab: number) => {
    setSelectedTab(tab);
  };

  const onInfoIconPress = () => {
    setIsInfoSheetOpen(true);
    infoSheetRef?.current?.present();
    BottomSheetManager.open(infoSheetRef.current);
  };

  const closeInfoSheet = () => {
    setIsInfoSheetOpen(false);
    infoSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const onReqApproval = async (item: {}) => {
    console.log("iteminsidemodal", item);
    setPressedItem(item);
    setIsBottomSheetOpen(true);
    bottomSheetRef?.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const onItemPress = async (item: {}) => {
    await logEvent("request_card_click", {
      ticket_no: item?.number ?? item?.task_number,
    });
    setPressedItem(item);
    setIsBottomSheetOpen(true);
    bottomSheetRef?.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const onCrossIconPress = () => {
    setIsBottomSheetOpen(false);
    bottomSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const onBottomSheetDismiss = () => {
    setIsBottomSheetOpen(false);
  };

  const onInfoSheetDismiss = () => {
    setIsInfoSheetOpen(false);
  };

  const onSeeAllButtonPress = async () => {
    if (selectedTab === 0) {
      // Alert.alert('')
      await logEvent("request_see_all", {
        source: "ServiceNow",
      });
    }
    navigation.navigate("WebView", {
      info: {
        title: selectedTab === 0 ? "My requests" : "Approvals",
        webViewUrl: `${Config.SERVICENOW_URL}/ukg?id=${
          selectedTab === 0 ? "my_requests" : "approvals"
        }`,
      },
    });
  };

  const onViewMoreDetails = async (pressedItem: FieldItem) => {
    console.log("item inside onViewMoreDetails", pressedItem);
    await logEvent("request_view_details", {
      ticket_no: pressedItem?.task_number,
    });
    onCrossIconPress();
    navigation.navigate("WebView", {
      info: {
        title: selectedTab === 0 ? "My requests" : "Approvals",
        webViewUrl: pressedItem?.redirectUrl ?? pressedItem?.link,
      },
    });
  };

  const onStatePress = () => {
    setHotReload((prev) => !prev);
  };

  const navigatingTo = () => {
    navigation.navigate("PopularSearches");
  };

  const goBack = () => {
    navigation.goBack();
  };

  console.log("requests", topTab);

  return {
    data,
    loader,
    topTab,
    goBack,
    headline,
    description,
    pressedItem,
    onItemPress,
    selectedTab,
    infoSheetRef,
    onStatePress,
    navigatingTo,
    getCurrentTab,
    onReqApproval,
    closeInfoSheet,
    setSelectedTab,
    bottomSheetRef,
    onInfoIconPress,
    onCrossIconPress,
    onViewMoreDetails,
    onInfoSheetDismiss,
    onSeeAllButtonPress,
    onBottomSheetDismiss,
    refreshing,
    onRefresh,
  };
};
