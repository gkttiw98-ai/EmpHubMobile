import React from "react";
import moment from "moment";
import styles from "./styles";
import { ErrorUI } from "../errorUI";
import { Icons } from "../../assets";
import FONTS from "../../utils/fonts";
import { MyDayTiles } from "../myDayTiles";
import colors from "../../constant/colors";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import { vh, vw } from "../../constant/dimensions";
import { endpoints } from "../../api/endpoints";
import { openLink } from "../../utils/commonFunctions";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { getApiCall, patchApiCall } from "../../api/authRequest";
import { Platform } from "react-native";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
} from "react-native";

export const MyDaySection = (props: MyDayProps) => {
  const navigation = useNavigation<any>();
  const [loader, setLoader] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const [currIdx, setCurrIdx] = React.useState(null);
  const [activeBtn, setActiveBtn] = React.useState("0");
  const [tasksList, setMyTasksList] = React.useState<any>({});
  const [itemBoxLoader, setItemBoxLoader] = React.useState(false);
  const [insiderLoader, setInsiderLoader] = React.useState(false);
  const [myCalendar, setMyCalendarData] = React.useState<any>([]);

  const refinedData = () => {
    if (props?.activeTab === 0) {
      return myCalendar;
    } else {
      if (tasksList?.incompleted || tasksList?.completed) {
        if (activeBtn == "0") {
          return tasksList?.incompleted ?? [];
        } else {
          return tasksList?.completed ?? [];
        }
      } else {
        return Array.isArray(tasksList) ? tasksList : [];
      }
    }
  };

  const startDate = moment().utc().toISOString();

  const getEndDate = () => {
    const start = moment(startDate).utc();
    let end = start.clone();
    let count = 0;

    while (count < 5) {
      end = end.add(1, "day");

      const day = end.day();
      if (day !== 0 && day !== 6) {
        count++;
      }
    }

    return end;
  };

  const endDate = getEndDate().toISOString();

  console.log("mydaymodule activeTab", startDate, "--->", endDate);

  const fetchMyCalendar = () => {
    !refreshing && setLoader(true);
    return getApiCall(
      `${endpoints.myCalendar}?startDate=${startDate}&endDate=${endDate}`,
    )
      .then(
        (response) => {
          setMyCalendarData(response?.data?.slice(0, 10) ?? []);
          console.log("response inside the apis", response);
        },
        (error) => {
          console.log("error inside the apis", error);
        },
      )
      .finally(() => {
        !refreshing && setLoader(false);
      });
  };

  const fetchTask = () => {
    !refreshing && setInsiderLoader(true);
    console.log(
      "task fetchtask",
      props?.categoryItem?.keyword?.length
        ? `${endpoints.todoList}${props?.categoryItem?.keyword}`
        : endpoints.todoList,
    );
    return getApiCall(
      props?.categoryItem?.keyword?.length
        ? `${endpoints.todoList}${props?.categoryItem?.keyword}`
        : endpoints.todoList,
    )
      .then(
        (response) => {
          if (response?.data?.completed && response?.data?.incompleted) {
            setMyTasksList({
              completed: response?.data?.completed,
              incompleted: response?.data?.incompleted,
            });
          } else {
            setMyTasksList(response?.data);
          }
          console.log("response inside the apis of todo list", response);
        },
        (error) => {
          console.log("error inside the apis", error);
        },
      )
      .finally(() => {
        !refreshing && setInsiderLoader(false);
      });
  };

  console.log("mytask", tasksList);

  const handleJoinPress = (item: { meetingUrl: string }) => {
    console.log("mydaymodule", item);
    openLink(item?.meetingUrl);
  };

  const onButtonPress = (activeBtn: string) => {
    setActiveBtn(activeBtn);
  };

  const onAddTaskPress = async () => {
    // await logEvent("task_add", {
    //   entry_point: "",
    // });
    props?.addTask?.();
  };

  const statusBasedPress = () => {
    navigation.navigate("WebView", {
      info: {
        title: props?.activeTab == 0 ? "Calendar" : "Tasks",
        webViewUrl:
          props?.activeTab == 0
            ? "https://outlook.cloud.microsoft/calendar/view/workweek"
            : "https://to-do.office.com/tasks/",
      },
    });
  };

  React.useEffect(() => {
    props?.getCount?.({
      calendar: myCalendar?.filter((item: any) =>
        moment().isBetween(moment(item.start), moment(item.end), "day", "[]"),
      )?.length,
      tasks:
        tasksList?.incompleted || tasksList?.completed
          ? activeBtn == "0"
            ? tasksList?.incompleted?.length
            : tasksList?.completed?.length
          : tasksList?.length,
    });
  }, [props?.categoryItem?.keyword, insiderLoader, activeBtn, loader]);

  React.useEffect(() => {
    if (props?.activeTab == 0) {
      fetchMyCalendar();
    } else {
      fetchTask();
    }
    if (
      props?.categoryItem?.name?.toLocaleLowerCase() == "important" ||
      props?.categoryItem?.name?.toLocaleLowerCase() == "planned"
    ) {
      setActiveBtn("0");
    }
  }, [props?.activeTab, props?.categoryItem?.keyword, props?.forceCall]);

  const markStatus = (
    { item, status }: { item: { id: string }; status: string },
    index: number | any,
  ) => {
    console.log("mydaymodule markstatus", item, status);
    setCurrIdx(index);
    setItemBoxLoader(true);
    patchApiCall(
      `${endpoints.todoList}/${props?.categoryItem?.ids}/task/${item?.id}`,
      { status: status },
    )
      .then(
        (response) => {
          console.log("respponse after marked status", response);
          fetchTask();
        },
        (error) => {},
      )
      .finally(() => {
        setItemBoxLoader(false);
      });
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await (props?.activeTab == 0 ? fetchMyCalendar() : fetchTask());
    } catch (error) {
      console.log("error inside the onRefresh", error);
    } finally {
      setRefreshing(false);
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <MyDayTiles
        key={index}
        item={item}
        index={index}
        currIdx={currIdx}
        itemBoxLoader={itemBoxLoader}
        activeTab={Number(activeBtn)}
        activeTopTab={props?.activeTab}
        handleJoinPress={handleJoinPress}
        data={refinedData?.()?.slice?.(0, 10)}
        onRadioPress={(item) => markStatus(item, index)}
      />
    );
  };

  const listFooterComponent = () => (
    <CustomButton
      buttonDisabled={false}
      onButtonPress={statusBasedPress}
      customTextStyle={styles.titleStyle}
      containerStyle={styles.listFooterBtnStyle}
      title={props?.activeTab === 0 ? "See all" : "Go to Microsoft To Do"}
    />
  );

  const keyExtractor = (item: { id: string }) => item?.id;

  const errorConfig = {
    btnTitle: props?.activeTab == 0 ? "Go to Outlook" : "Go to Microsoft To Do",
    desc:
      props?.activeTab == 0
        ? "No upcoming meetings."
        : "View and manage your Microsoft To Do\ntasks here.",
    Icon:
      props?.activeTab == 0 ? <Icons.MyCalendarIcon /> : <Icons.MyTodoIcon />,
  };
  const renderEmpty = () => (
    <ErrorUI
      needDscOnly
      needIconOnly
      dsc={errorConfig?.desc}
      onButtonPress={
        statusBasedPress
        // async () => {
        // await logEvent("go_to_ms_todo", { user_id: "" });
        // }
      }
      icon={errorConfig?.Icon}
      descStyle={styles.descStyle}
      btnTitle={errorConfig?.btnTitle}
      innerContainer={styles.innerContainer}
      buttonTitleStyle={styles.buttonTitleStyle}
      mainContainerStyle={styles.errorUIcontainer}
    />
  );

  const renderRefreshControl = () => (
    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  );

  return (
    <ContentWrapper self customStyle={styles.container}>
      {loader && !refreshing ? (
        <ActivityIndicator size={"small"} style={StyleSheet.absoluteFill} />
      ) : (
        <React.Fragment>
          {props?.activeTab === 1 && (
            <ContentWrapper
              row
              center
              between
              customStyle={{ marginBottom: vh(16) }}
            >
              <ContentWrapper row between customStyle={styles.statusContainer}>
                <CustomButton
                  title="Pending"
                  buttonDisabled={false}
                  onButtonPress={() => onButtonPress("0")}
                  customTextStyle={{
                    fontSize: 14,
                    fontFamily: FONTS.semibold,
                    color:
                      activeBtn === "0"
                        ? colors.white_FFFFFF
                        : colors.green_005151,
                  }}
                  containerStyle={
                    [
                      styles.buttonContainer,
                      {
                        backgroundColor:
                          activeBtn === "0"
                            ? colors.green_005151
                            : colors.green_0051511A,
                      },
                    ] as any
                  }
                />
                {props?.categoryItem?.name?.toLocaleLowerCase() !==
                  "important" &&
                  props?.categoryItem?.name?.toLocaleLowerCase() !==
                    "planned" && (
                    <CustomButton
                      title="Completed"
                      buttonDisabled={false}
                      onButtonPress={() => onButtonPress("1")}
                      customTextStyle={{
                        fontSize: 14,
                        fontFamily: FONTS.semibold,
                        color:
                          activeBtn === "1"
                            ? colors.white_FFFFFF
                            : colors.green_005151,
                      }}
                      containerStyle={
                        [
                          styles.buttonContainer,
                          {
                            backgroundColor:
                              activeBtn === "1"
                                ? colors.green_005151
                                : colors.green_0051511A,
                          },
                        ] as any
                      }
                    />
                  )}
              </ContentWrapper>
              <CustomButton
                title="Add task"
                icon={Icons.AddIcon}
                buttonDisabled={false}
                onButtonPress={onAddTaskPress}
                customTextStyle={styles.addTaskStyle}
                iconNtextContainerStyle={styles.iconContainerStyle}
              />
            </ContentWrapper>
          )}
          {props?.activeTab === 1 && (
            <CustomButton
              icon={Icons.CircularForwardIcon}
              buttonDisabled={false}
              customTextStyle={styles.taskText}
              onButtonPress={props?.dropdownBtnPress}
              iconStyle={{ transform: [{ rotate: "90deg" }] }}
              iconNtextContainerStyle={styles.taskButton}
              title={
                props?.categoryItem?.name?.length > 0
                  ? props?.categoryItem?.name
                  : "Tasks"
              }
            />
          )}
          {loader && !refreshing ? (
            <ActivityIndicator style={StyleSheet.absoluteFill} />
          ) : (
            <React.Fragment>
              {insiderLoader && !refreshing ? (
                <ActivityIndicator
                  size={"small"}
                  style={StyleSheet.absoluteFill}
                />
              ) : (
                <React.Fragment>
                  <FlatList
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    data={refinedData?.()?.slice(0, 10)}
                    // data={[{}, {}, {}]}
                    refreshControl={renderRefreshControl()}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={
                      refinedData?.()?.length ? listFooterComponent : undefined
                    }
                    ListEmptyComponent={renderEmpty}
                    contentContainerStyle={
                      // styles.listContainer
                      refinedData?.()?.length
                        ? styles.listContainer
                        : Platform.OS === "ios"
                        ? styles.listContaineriOS
                        : null
                    }
                    style={{
                      marginTop: refinedData?.()?.length
                        ? props?.activeTab === 1
                          ? vh(20)
                          : vh(0)
                        : props?.activeTab === 1
                        ? vh(17)
                        : vh(-3),
                    }}
                  />
                </React.Fragment>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </ContentWrapper>
  );
};
