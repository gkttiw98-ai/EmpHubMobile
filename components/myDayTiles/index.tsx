import React from "react";
import moment from "moment";
import styles from "./styles";
import { Icons } from "../../assets";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import { TimerTag } from "../categoryTag/timer";
import { ActivityIndicator } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import { useNavigation } from "@react-navigation/native";

const formatDateLabel = (timestamp: string) => {
  if (!timestamp) return "";
  const inputDate = moment.utc(timestamp).local();
  if (!inputDate.isValid()) return "";
  if (inputDate.isSame(moment(), "day")) {
    return "Today";
  }
  return inputDate.format("MMM D");
};

export const MyDayTiles = (props: MyDayTilesProps) => {
  const navigation = useNavigation<any>();
  console.log("props inside MyDayTiles", props?.item, props?.index);

  const meetingLength = `${props?.item?.duration?.time} ${
    props?.item?.duration?.type === "H"
      ? props?.item?.duration?.time > 1
        ? "Hours"
        : "Hour"
      : props?.item?.duration?.time > 1
      ? "Mins"
      : "Min"
  }`;

  const iconName = (
    props?.activeTopTab === 0
      ? props?.item?.meetingResponse == "notResponded"
        ? Icons.StrippedIcon
        : Icons.BoldStripIcon
      : props?.activeTab === 0 && props?.item?.status !== "completed"
      ? Icons.EmptyCircleIcon
      : Icons.CheckmarkIcon
  ) as any;

  const radioButtonPress = () => {
    if (props?.activeTopTab == 0) {
      navigation.navigate("WebView", {
        info: {
          title: "Outlook",
          webViewUrl: props?.item?.webLink,
        },
      });
    } else {
      props?.onRadioPress({
        item: props?.item,
        status:
          props?.item?.status !== "completed" ? "completed" : "notStarted",
      });
    }
  };

  const firstValidIndex = React.useMemo(() => {
    if (props?.activeTopTab !== 0) return -1;

    return props?.data?.findIndex((item) => {
      const isToday = moment(item?.start).local().isSame(moment(), "day");

      if (!isToday) return false;

      const type = item?.duration?.type?.toLowerCase();
      if (type === "d") return false;

      const diff = moment.utc(item?.start).diff(moment.utc());

      return diff > 0;
    });
  }, [props?.data, props?.activeTopTab]);

  console.log("dueDateTime", props?.item?.dueDateTime);

  const isNow = (item: any) => {
    const now = moment().utc();
    const start = moment(item?.start).utc();
    const end = moment(item?.end).utc();

    return now.isBetween(start, end, undefined, "[]");
  };

  return (
    <ContentWrapper
      isDisabled={false}
      onPress={radioButtonPress}
      customStyle={styles.itemContainer}
    >
      {props?.index !== 0 && <ContentWrapper customStyle={styles.divider} />}
      {props?.index === firstValidIndex && (
        <TimerTag
          item={props?.item}
          index={props?.index}
          time={props?.item?.start ?? ""}
          customTagStyle={styles.tagStyle}
          titleStyle={styles.timerTimeStyle}
        />
      )}
      <ContentWrapper row center between>
        <ContentWrapper
          row
          customStyle={styles.leftSection}
          center={props?.activeTopTab === 0}
        >
          {props?.currIdx === props?.index && props?.itemBoxLoader ? (
            <ActivityIndicator
              size={"small"}
              style={{ marginRight: vw(10), marginBottom: vh(21) }}
            />
          ) : (
            <CustomButton
              icon={iconName}
              onButtonPress={radioButtonPress as any}
              containerStyle={{ marginRight: vw(10) }}
              buttonDisabled={props?.activeTopTab == 0}
            />
          )}
          {props?.activeTopTab === 0 && (
            <ContentWrapper customStyle={styles.timeContainer}>
              {props?.item?.duration?.type?.toLowerCase() !== "d" ? (
                <React.Fragment>
                  <TextWrapper
                    h14
                    regular
                    title={moment
                      .utc(props?.item?.start ?? "")
                      .local()
                      .format("h:mm A")}
                    style={styles.text}
                  />
                  <TextWrapper
                    h12
                    regular
                    title={meetingLength}
                    style={{ ...styles.text, marginTop: 6 }}
                  />
                </React.Fragment>
              ) : (
                <TextWrapper
                  h12
                  regular
                  title={"All Day"}
                  style={{ marginRight: 16 }}
                />
              )}
            </ContentWrapper>
          )}
          <ContentWrapper>
            <TextWrapper
              h14
              regular
              numberOfLines={1}
              title={(props?.item?.title ?? props?.item?.subject) || "-"}
              style={[
                styles.text,
                {
                  ...styles.heading,
                  maxWidth: vw(props?.activeTopTab === 1 ? 280 : 170),
                },
                props?.activeTopTab === 1 &&
                  props?.activeTab === 1 && {
                    textDecorationLine: "line-through",
                  },
              ]}
            />
            {(props?.activeTopTab == 0 ||
              props?.item?.dueDateTime?.length > 0) && (
              <ContentWrapper
                row
                center
                customStyle={{
                  marginTop: vh(props?.activeTopTab === 1 ? 10 : 6),
                }}
              >
                <Icons.MyDayCalendarIcon
                  style={{ marginRight: vw(props?.activeTopTab === 1 ? 9 : 6) }}
                />
                <TextWrapper
                  h12
                  regular
                  style={styles.text}
                  title={
                    props?.activeTopTab == 0
                      ? isNow(props?.item)
                        ? "Now"
                        : formatDateLabel(
                            (props?.item?.dueDateTime ?? props?.item?.start) ||
                              "",
                          )
                      : formatDateLabel(
                          (props?.item?.dueDateTime ?? props?.item?.start) ||
                            "",
                        )
                  }
                />
              </ContentWrapper>
            )}
          </ContentWrapper>
        </ContentWrapper>
        {props?.activeTopTab === 0 &&
          props?.item?.meetingUrl?.length &&
          moment(props?.item?.start)?.local?.().isSame?.(moment?.(), "day") && (
            <CustomButton
              title={"Join"}
              buttonDisabled={false}
              customTextStyle={styles.joinText}
              containerStyle={styles.joinButton}
              onButtonPress={() => props?.handleJoinPress(props?.item)}
            />
          )}
      </ContentWrapper>
    </ContentWrapper>
  );
};
