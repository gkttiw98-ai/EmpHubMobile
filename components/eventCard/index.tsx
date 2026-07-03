import styles from "./styles";
import { Icons } from "../../assets";
import { EventCardProps, EventItem } from "./@types";
import { CategoryTag } from "../categoryTag";
import { TextWrapper } from "../textWrapper";
import { vw } from "../../constant/dimensions";
import ContentWrapper from "../contentWrapper";
import { dateFromatSelection } from "../../utils/commonFunctions";
import { Dimensions, View, ActivityIndicator, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import colors from "../../constant/colors";
import { logEvent } from "../../utils/firebase";
import React from "react";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const PADDING = vw(22);
const CARD_WIDTH = SCREEN_WIDTH - 2 * PADDING;
const CALENDAR_BADGE = vw(44);
const BADGE_HALF = vw(21);

export const EventCard = (props: EventCardProps) => {
  const [currentIdx, setCurrentIdx] = React.useState(null);

  const handleNavigation = async (item: unknown | any) => {
    await logEvent("event_card_click", {
      event_title: item?.Title,
    });
    props?.navigation.navigate("WebView", {
      info: { title: "Upcoming event", webViewUrl: item?.eventLink },
    });
  };

  const linkNavigation = (item: unknown | any) => {
    props?.navigation.navigate("WebView", {
      info: { title: "", webViewUrl: item?.Workspace?.Url },
    });
  };

  const iconSelection = (item: EventItem, index: number) => {
    const dmns = vw(30);
    if (props?.loader && currentIdx === index) {
      return <ActivityIndicator />;
    }
    if (item?.addedToCalendar) {
      return <Icons.CircularTickIcon/>;
    }
    return (
      <Icons.UpcomingCalendarIcon
        width={dmns}
        height={dmns}
        onPress={() => {
          setCurrentIdx(index);
          props?.addUpcomingEvents?.(item);
        }}
      />
    );
  };

  return (
    <ContentWrapper
      defaultShadow
      isDisabled={false}
      onPress={() => handleNavigation(props?.item)}
      customStyle={[
        {
          style: styles.imageBackgroundStyle,
          width: CARD_WIDTH,
          marginRight: props?.dataLength !== props?.index ? PADDING : 0,
        },
        props?.renderprops?.ItemContainerStyle,
      ]}
    >
      <ContentWrapper customStyle={styles.cardSurface}>
        <ContentWrapper
          between
          pointerEvents="box-none"
          customStyle={[styles.innerContainerStyle, styles.eventInfoContainer]}
        >
          <ContentWrapper customStyle={styles.dateContainerStyle}>
            <CategoryTag
              titleStyle={styles.dateInfoStyle}
              customTagStyle={styles.dateCapsule}
              title={dateFromatSelection(props?.item)}
            />
            <TextWrapper
              h12
              medium
              numberOfLines={1}
              style={styles.category}
              title={props?.item?.SiteName ?? "-"}
            />
          </ContentWrapper>
          <TextWrapper
            h14
            regular
            numberOfLines={2}
            style={styles.eventInfoStyle}
            title={props?.item?.LinkTitle ?? "-"}
          />
          <ContentWrapper>
            {(props?.item?.Workspace?.Url?.length ||
              props?.item?.Location?.length) && (
              <ContentWrapper row center customStyle={styles.platformRow}>
                {props?.item?.Workspace?.Url?.length && (
                  <Icons.LinkIcon
                    style={styles.iconStyle}
                    onPress={() => linkNavigation(props?.item)}
                  />
                )}
                {props?.item?.Location?.length && (
                  <Icons.LocationIcon style={styles.iconStyle} />
                )}
                {props?.item?.Location?.length && (
                  <TextWrapper
                    h12
                    regular
                    numberOfLines={1}
                    style={styles.platformText}
                    title={
                      props?.item?.Location?.length
                        ? props?.item?.Location
                        : "-"
                    }
                  />
                )}
              </ContentWrapper>
            )}
          </ContentWrapper>
        </ContentWrapper>
        <ContentWrapper
          customStyle={styles.calendarBadgeWrap}
          pointerEvents="box-none"
        >
          <Svg
            width={CALENDAR_BADGE}
            height={CALENDAR_BADGE}
            viewBox={`0 0 ${CALENDAR_BADGE} ${CALENDAR_BADGE}`}
            style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}
          >
            <Circle
              cx={BADGE_HALF}
              cy={BADGE_HALF}
              r={BADGE_HALF}
              fill={'rgba(211, 211, 211, 0.4)'}
            />
          </Svg>
          <ContentWrapper center>
            {iconSelection(props?.item, props?.index)}
          </ContentWrapper>
        </ContentWrapper>
      </ContentWrapper>
    </ContentWrapper>
  );
};
