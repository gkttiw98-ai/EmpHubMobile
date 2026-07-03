import React, { useEffect, useMemo } from "react";
import { styles } from "./styles";
import { Icons } from "../../assets";
import { Alert, Animated, Pressable } from "react-native";
import colors from "../../constant/colors";
import HomeStackScreen from "../home-stack";
import Svg, { Path } from "react-native-svg";
import { vw, vh } from "../../constant/dimensions";
import { StyleSheet, View, Dimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import ContentWrapper from "../../components/contentWrapper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FONTS from "../../utils/fonts";
import { News } from "../../screens/news";
import { TextWrapper } from "../../components/textWrapper";
import { useDrawerStatus } from "@react-navigation/drawer";
import RequestScreen from "../../screens/request";
import MyDay from "../../screens/myday";
import { CustomButton } from "../../components/customButton";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import type { BottomTabParamList, StoredEventCategory } from "./@type";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";
import SheetContent from "../drawerNavigation/SheetContent";
import { logEvent } from "../../utils/firebase";
import { getActiveRouteName } from "../../utils/getActiveRoute";
import { hamburgerItems } from "../../utils/localData";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

const EVENTS_CATEGORIES_STORAGE_KEY = "events_categories";

const TaviIconSize = vw(46);
const TaviIconMarginTop = vh(5.5);
const labelMarginTop = vh(5.2);

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTab: React.FC = () => {
  const navigation = useNavigation<any>();
  const { bottom } = useSafeAreaInsets();
  const drawerStatus = useDrawerStatus();
  const [menuItems, setMenuItems] = React.useState<any[]>([]);
  const [bottomSheetOpen, setBottomSheetOpen] = React.useState(false);

  const bottomSheetRef = React.useRef<BottomSheetModal>(null);

  console.log("bottom", bottom);

  async function loadEventCategories() {
    try {
      const response = await getApiCall<{ categories: string[] }>(
        endpoints.commonsEventsCategories,
      );
      const names = ["All", ...(response?.data?.categories ?? [])] ?? [];
      const items: StoredEventCategory[] = names.map((name, i) => ({
        name,
        active: i === 0,
      }));
      console.log("items from the loadEventCategories", response?.data);
      await AsyncStorage.setItem(
        EVENTS_CATEGORIES_STORAGE_KEY,
        JSON.stringify(items),
      );
    } catch {
      // optional: log later
    }
  }

  const hamburgerListing = () => {
    getApiCall(endpoints?.hamburgerList)
      .then(
        (response) => {
          setMenuItems(response?.data ?? []);
        },
        (error) => {
          console.log("error in the hamburger", error);
        },
      )
      .finally(() => {
        setMenuItems((prev) => [
          {
            item: hamburgerItems[1]?.item,
            url: hamburgerItems[1]?.url,
          },
          {
            item: hamburgerItems[2]?.item,
            url: hamburgerItems[2]?.url,
          },
          ...prev,
        ]);
      });
  };

  const getProfilePhoto = () => {
    getApiCall("/api/v1/me/photo")
      .then(
        (response) => {
          const status = `${response?.data?.split(" ")?.[0]}_${
            response?.data?.split(" ")?.[1]
          }`.toLocaleUpperCase();

          console.log("response photo", response?.data);
          AsyncStorage.setItem(
            "photo",
            status !== "NO_IMAGE" ? response?.data : null,
          );
        },
        (error) => {
          console.log("error inside getNews", error);
        },
      )
      .finally(() => {});
  };

  useEffect(() => {
    loadEventCategories();
    hamburgerListing();
    getProfilePhoto();
  }, []);

  const onDismiss = () => {
    bottomSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const toggleBottomSheet = () => {
    setBottomSheetOpen(true);
    bottomSheetRef?.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const renderBackdrop = React.useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    [],
  );

  const tabBarStyle = useMemo(() => {
    const base = { ...styles.tabBarStyle, height: bottom + vh(63) };
    if (drawerStatus === "open") {
      return { ...base, display: "none" as const };
    }
    return base;
  }, [bottom, drawerStatus]);

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.green_005151,
          tabBarInactiveTintColor: '#869AA5',
          tabBarStyle,

          tabBarBackground: () => {
            const { width } = Dimensions.get("window");
            const barH = bottom + vh(70);

            const NOTCH_RADIUS = 7.5;
            const CENTER = 50;

            const left = CENTER - NOTCH_RADIUS;
            const right = CENTER + NOTCH_RADIUS;

            const aspect = width / barH;

            const rx = NOTCH_RADIUS;
            const ry = NOTCH_RADIUS * aspect;

            const path = `
            M 0 0
            L ${left} 0
            A ${rx} ${ry} 0 0 0 ${right} 0
            L 100 0
            L 100 100
            L 0 100
            Z
          `;

            return (
              <View
                style={[StyleSheet.absoluteFill, styles.tabBarBg]}
                pointerEvents="none"
              >
                <Svg
                  width={width}
                  height={barH}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <Path d={path} fill="#FFFFFF" strokeLinejoin="round" />
                </Svg>
                <LinearGradient
                  pointerEvents="none"
                  colors={[
                    "rgba(0, 0, 0, 0.1)",
                    "rgba(0, 0, 0, 0.04)",
                    "rgba(0, 0, 0, 0)",
                  ]}
                  locations={[0, 0.45, 1]}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 0, y: 0 }}
                  style={styles.tabBarTopShadowGradient}
                />
              </View>
            );
          },

          tabBarShowLabel: true,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStackScreen}
          options={{
            tabBarLabelStyle: {
              marginTop: labelMarginTop,
              fontFamily: FONTS.bold,
            },
            tabBarIcon: ({ focused }) => (
              <ContentWrapper customStyle={styles.tabBarContainer}>
                {focused ? (
                  <Icons.HomeActiveIcon />
                ) : (
                  <Icons.HomeInactiveIcon />
                )}
              </ContentWrapper>
            ),
          }}
        />
        <Tab.Screen
          name="News"
          component={News}
          options={{
            tabBarLabelStyle: {
              marginTop: labelMarginTop,
              fontFamily: FONTS.semibold,
            },
            tabBarIcon: ({ focused }) => (
              <ContentWrapper customStyle={styles.tabBarContainer}>
                {focused ? (
                  <Icons.NewsActiveIcon />
                ) : (
                  <Icons.NewsInactiveIcon />
                )}
              </ContentWrapper>
            ),
          }}
        />
        <Tab.Screen
          name="Tavi"
          component={() => null}
          options={{
            tabBarLabelStyle: {
              marginTop: TaviIconMarginTop,
              fontFamily: FONTS.semibold,
            },
            tabBarIcon: () => (
              <Animated.View style={[styles.taviWrapper]}>
                <Icons.TaviIcon
                  width={TaviIconSize}
                  onPress={async () => {
                    const currentPage = getActiveRouteName(
                      navigation.getState(),
                    );

                    await logEvent("tavi_open", {
                      current_page: currentPage,
                    });

                    navigation.navigate("WebView", {
                      info: {
                        title: "Tavi",
                        webViewUrl: "https://ukg.moveworks.com/assistant",
                      },
                    });
                  }}
                />
              </Animated.View>
            ),
          }}
        />
        <Tab.Screen
          name="My day"
          component={MyDay}
          options={{
            tabBarLabelStyle: {
              marginTop: labelMarginTop,
              fontFamily: FONTS.semibold,
            },
            tabBarIcon: ({ focused }) => (
              <ContentWrapper customStyle={styles.tabBarContainer}>
                {focused ? (
                  <Icons.MyDayActiveIcon />
                ) : (
                  <Icons.MyDayInactiveIcon />
                )}
              </ContentWrapper>
            ),
          }}
        />
        <Tab.Screen
          name="Menu"
          component={() => null}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              toggleBottomSheet();
            },
          }}
          options={{
            tabBarLabelStyle: {
              marginTop: labelMarginTop,
              fontFamily: FONTS.semibold,
            },
            tabBarIcon: ({ focused }) => (
              <ContentWrapper customStyle={styles.tabBarContainer}>
                {focused ? (
                  <Icons.MenuIcon onPress={toggleBottomSheet} />
                ) : (
                  <Icons.MenuIcon onPress={toggleBottomSheet} />
                )}
              </ContentWrapper>
            ),
          }}
        />
      </Tab.Navigator>
      <BottomSheetModal
        index={0}
        ref={bottomSheetRef}
        enablePanDownToClose
        onDismiss={onDismiss}
        enableDynamicSizing
        maxDynamicContentSize={vh(540)}
        backdropComponent={renderBackdrop}
      >
        <SheetContent
          data={menuItems}
          navigation={navigation}
          bottomSheetRef={bottomSheetRef}
        />
      </BottomSheetModal>
    </>
  );
};

export default BottomTab;
