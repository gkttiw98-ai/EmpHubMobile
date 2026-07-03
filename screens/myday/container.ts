import React from "react";
import { Alert } from "react-native";
import { getApiCall } from "../../api/authRequest";
import { endpoints } from "../../api/endpoints";
import { useIsFocused, useRoute } from "@react-navigation/native";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

export const useMyDay = (props: { navigation: any }) => {
  const bottomSheetRef = React.useRef(null);
  const [tabInfo, setTabInfo] = React.useState(0);
  const addTaskbottomSheetRef = React.useRef(null);
  const [filter, setFilter] = React.useState<any>([]);
  const [isAddTaskSheetOpen, setIsAddTaskSheetOpen] = React.useState(false);
  const [currItemIdx, setCurrItemIdx] = React.useState(0);
  const [forceUpdate, setForceUpdate] = React.useState(false);
  const [task, setTask] = React.useState({ name: "", keyword: "", ids: "" });
  const [createTaskType, setCreateTaskType] = React.useState({
    addname: "",
    addkeyword: "",
  });
  const [open, setOpen] = React.useState({ dropdown: 0, add: -1, info: 0 });
  const [myDayTabs, setMyDayTabs] = React.useState([
    { title: `My calendar`, active: tabInfo == 0 },
    { title: `Tasks`, active: tabInfo == 1 },
  ]);
  const { params } = useRoute();

  console.log("params inside route", params?.calendar);

  React.useEffect(() => {
    setMyDayTabs([
      { title: `My calendar`, active: tabInfo == 0 },
      { title: `Tasks`, active: tabInfo == 1 },
    ]);
    if (params?.calendar) {
      setTabInfo(0);
    }
    if (params?.tasks) {
      setTabInfo(1);
    }
  }, [params?.calendar, params?.tasks]);

  const getCurrentTab = (info: number) => {
    setTabInfo(info);
  };

  const openBottomSheet = () => {
    setOpen((prev) => ({ ...prev, dropdown: 0, add: -1 }));
    bottomSheetRef?.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const closeBottomSheet = () => {
    bottomSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const openAddTaskbottomSheet = () => {
    setOpen((prev) => ({ ...prev, dropdown: -1, add: 0 }));
    addTaskbottomSheetRef?.current?.present();
    BottomSheetManager.open(addTaskbottomSheetRef.current);
  };

  const closeAddTaskbottomSheet = () => {
    addTaskbottomSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const onTaskPress = (item: {
    name: string;
    keyword: string;
    index: number;
    id: string;
  }) => {
    setTask({ name: item?.name, keyword: item?.keyword, ids: item?.id });
    setCurrItemIdx(item?.index);
    closeBottomSheet();
    console.log("modal state", open);
    setOpen((prev) => ({ ...prev, dropdown: -1, add: 0 }));
  };

  const forceCallApi = () => {
    setForceUpdate((prev) => !prev);
  };

  const fetchFilter = () => {
    getApiCall(endpoints.filter)
      .then((response) => {
        let data = Array.isArray(response?.data) ? [...response?.data] : [];

        const index = data.findIndex(
          (item) => item?.displayName?.toLowerCase() === "tasks",
        );

        if (index > 0) {
          const [item] = data?.splice(index, 1);
          data?.unshift(item);
        }
        setTask({
          name: data?.[0]?.displayName,
          keyword: data?.[0]?.listType?.length
            ? `/type/${data?.[0]?.listType}/tasks`
            : `/${data?.[0]?.id}/tasks`,
          ids: data?.[0]?.id,
        });
        setFilter(data);
      })
      .catch((error) => {
        console.log("error inside the apis", error);
      })
      .finally(() => {});
  };

  const isFocused = useIsFocused();

  React.useEffect(() => {
    fetchFilter();
  }, [isFocused]);

  console.log("myDayTabsmyDayTabsmyDayTabs", myDayTabs);

  const getCount = (item) => {
    console.log("itemgetcount", item);
    setMyDayTabs([
      {
        title: `My calendar`,
        active: tabInfo == 0,
      },
      {
        title: `Tasks`,
        active: tabInfo == 1,
      },
    ]);
  };

  const onInfoIconPress = () => {
    // infoSheetRef?.current?.present();
  };

  const closeInfoSheet = () => {
    // infoSheetRef?.current?.close();
  };

  const onChange = (index: number) => setIsAddTaskSheetOpen(index >= 0);

  const navigatingTo = () => {
    props?.navigation?.navigate("PopularSearches");
  };

  return {
    task,
    open,
    params,
    filter,
    tabInfo,
    onChange,
    getCount,
    myDayTabs,
    forceUpdate,
    currItemIdx,
    onTaskPress,
    navigatingTo,
    forceCallApi,
    getCurrentTab,
    bottomSheetRef,
    closeInfoSheet,
    createTaskType,
    onInfoIconPress,
    openBottomSheet,
    closeBottomSheet,
    isAddTaskSheetOpen,
    addTaskbottomSheetRef,
    setIsAddTaskSheetOpen,
    openAddTaskbottomSheet,
    closeAddTaskbottomSheet,
  };
};
