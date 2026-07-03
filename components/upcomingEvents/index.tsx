import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import { ErrorUI } from "../errorUI";
import { EventCard } from "../eventCard";
import { TextWrapper } from "../textWrapper";
import { FrameSlider } from "../frameSlider";
import { vh } from "../../constant/dimensions";
import ContentWrapper from "../contentWrapper";
import { endpoints } from "../../api/endpoints";
import { useNavigation } from "@react-navigation/native";
import { getApiCall, postApiCall } from "../../api/authRequest";
import { RenderItemTypes, UpcomingEventsProps } from "./@types";
import { ActivityIndicator, Animated, Platform } from "react-native";
import { logEvent } from "../../utils/firebase";
import colors from "../../constant/colors";

export const UpcomingEvents = (props: UpcomingEventsProps) => {
  const navigation = useNavigation<any>();
  const [data, setData] = React.useState<any[]>([]);
  const [loader, setLoader] = React.useState(false);
  const [fetching, setFetching] = React.useState(false);

  console.log("props inside", props?.category);

  const listData = props?.data ?? data;
  const listForSlice = props?.data != null ? props.data : data;

  const onViewAllPress = async () => {
    await logEvent("event_see_all", {
      total_count: listData?.length,
    });
    navigation.navigate("UpcomingEvents");
  };

  const getUpcomingEvents = () => {
    const params =
      props?.category && props?.category !== "All"
        ? { category: props.category }
        : {};
    console.log("params inside category api", params);
    if (props?.showFetchIndicator) {
      setFetching(true);
    }
    getApiCall(endpoints.upcomingEvents, params)
      .then((response) => {
        console.log("response inside getAllApi", response);
        setData(response?.data ?? []);
      })
      .catch(() => {})
      .finally(() => {
        if (props?.showFetchIndicator) {
          setFetching(false);
        }
      });
  };

  React.useEffect(() => {
    getUpcomingEvents();
  }, [props?.category]);

  const addUpcomingEvents = async (body: any) => {
    setLoader(true);
    await logEvent("event_add_calendar", {
      event_title: body?.Title,
    });
    postApiCall(endpoints?.upcomingEvents, body)
      .then(() => {
        getUpcomingEvents();
      })
      .catch(() => {})
      .finally(() => {
        setLoader(false);
      });
  };

  const getItemAnimatedStyle = React.useCallback(
    (index: number, scrollX: Animated.Value, itemWidth: number) => {
      const inputRange = [
        (index - 1) * itemWidth,
        index * itemWidth,
        (index + 1) * itemWidth,
      ];

      return {
        transform: [
          {
            scale: scrollX.interpolate({
              inputRange,
              outputRange: [0.77, 1, 0.77],
              extrapolate: "clamp",
            }),
          },
        ],
      };
    },
    [],
  );

  const renderItem = ({ item, index }: RenderItemTypes) => {
    return (
      <EventCard
        item={item}
        index={index}
        data={listData}
        loader={loader}
        navigation={navigation}
        dataLength={listData?.length - 1}
        addUpcomingEvents={(body) => addUpcomingEvents(body)}
        renderprops={{ ItemContainerStyle: props?.ItemContainerStyle }}
      />
    );
  };

  const styling = !props?.disableViewAllSection
    ? { ios: 14, android: 10 }
    : { ios: 0, android: 0 };

  const showSpinner = props?.showFetchIndicator && fetching;

  return (
    <ContentWrapper
      customStyle={{
        marginTop: vh(Platform.OS == "ios" ? styling.ios : styling.android),
      }}
    >
      {!props?.disableViewAllSection && (
        <ContentWrapper
          row
          between
          center
          customStyle={styles.labelContainerStyle}
        >
          <TextWrapper
            h16
            semibold
            style={styles.labelStyle}
            title={"Upcoming events"}
          />
          <ContentWrapper>
            {listForSlice?.length > 3 && (
              <ContentWrapper
                row
                center
                isDisabled={false}
                onPress={onViewAllPress}
                customStyle={{
                  padding: 10,
                  borderRadius: 4,
                  backgroundColor: colors.green_0051511A,
                }}
              >
                <TextWrapper
                  h12
                  medium
                  title="See all"
                  style={styles.viewAllStyle}
                />
                <Icons.CircularForwardIcon />
              </ContentWrapper>
            )}
          </ContentWrapper>
        </ContentWrapper>
      )}
      {showSpinner ? (
        <ContentWrapper center customStyle={styles.fetchIndicatorContainer}>
          <ActivityIndicator size={30} />
        </ContentWrapper>
      ) : listData?.length > 0 ? (
        <FrameSlider
          renderItem={renderItem}
          data={
            props?.data ??
            (props?.disableViewAllSection ? data : data?.slice(0, 4))
          }
          getItemAnimatedStyle={getItemAnimatedStyle}
          needHorizontalView={props?.needHorizontalView}
          needSlidingAnimation={props?.needSlidingAnimation}
          mainContainerStyle={styles.paginationContainer}
          slidingPaginationContainer={styles.paginationContainer}
          flatlistContentStyle={[
            styles.flatlistContentStyle,
            props.flatlistContentStyle,
          ]}
        />
      ) : (
        <ErrorUI
          needDscOnly
          needIconOnly
          icon={<Icons.EmptyCalendarIcon />}
          mainContainerStyle={styles.errorUIstyle}
          descStyle={{ height: vh(45), color: '#13352C' }}
          dsc={`No upcoming events.\nPlease check back later.`}
        />
      )}
    </ContentWrapper>
  );
};
