import React from "react";
import { Icons } from "../../assets";
import constant from "../../constant";
import colors from "../../constant/colors";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import { vh, vw } from "../../constant/dimensions";
import { hamburgerItems } from "../../utils/localData";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";

interface SheetContentProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  navigation: any;
  data: { item: string; url: string }[];
}

const SheetContent: React.FC<SheetContentProps> = (props) => {
  const [MENU_ITEMS, setMenuItems] = React.useState<any>([]);
  const [isScrollEnabled, setIsScrollEnabled] = React.useState(false);

  const navigateToScreens = (item: { item: string; url: string }) => {
    props?.bottomSheetRef?.current?.close();
    if (item?.url?.includes("https://")) {
      props?.navigation.navigate("WebView", {
        info: {
          title: item?.item,
          webViewUrl: item?.url,
        },
      });
    } else {
      props?.navigation.navigate(item?.url);
    }
  };

  const renderMenuItem = (
    item: { item: string; url: string },
    index: number,
  ) => (
    <ContentWrapper>
      <TouchableOpacity
        key={index}
        activeOpacity={0.6}
        style={styles.menuItem}
        onPress={() => navigateToScreens(item)}
      >
        <TextWrapper h14 regular style={styles.menuLabel} title={item?.item} />
        <ContentWrapper customStyle={styles.rightIconWrapper}>
          <Icons.DrawerRightIcon />
        </ContentWrapper>
      </TouchableOpacity>
      {(index == 0 || index !== props.data?.length - 1) && (
        <ContentWrapper self customStyle={styles.spacer} />
      )}
    </ContentWrapper>
  );

  const hamburgerListing = () => {
    getApiCall(endpoints?.hamburgerList)
      .then(
        (response) => {
          console.log("response in the hamburger", response?.data);
          setMenuItems(response?.data ?? []);
        },
        (error) => {
          console.log("error in the hamburger", error);
        },
      )
      .finally(() => {
        setMenuItems((prev: any[]) => [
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

  console.log("menuitems", MENU_ITEMS);

  React.useEffect(() => {
    hamburgerListing();
  }, []);

  return (
    <ContentWrapper customStyle={styles.container}>
      <TextWrapper semibold h20 style={styles.title} title={"Menu"} />

      {props.data?.length ? (
        <BottomSheetScrollView
          style={styles.menuScroll}
          scrollEnabled={isScrollEnabled}
          nestedScrollEnabled
          showsVerticalScrollIndicator={isScrollEnabled}
          contentContainerStyle={styles.menuContainer}
          onContentSizeChange={(_, height) => {
            setIsScrollEnabled(height > vh(535));
          }}
        >
          {props.data.map(renderMenuItem)}

          <ContentWrapper
            customStyle={{
              height: constant.vh(40),
            }}
          />
        </BottomSheetScrollView>
      ) : (
        <ContentWrapper
          center
          justifyCenter
          customStyle={styles.loaderContainer}
        >
          <ActivityIndicator size="small" />
        </ContentWrapper>
      )}
    </ContentWrapper>
  );
};

export default SheetContent;

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: constant.vw(20),
    paddingBottom: constant.vw(40),
  },
  title: {
    marginVertical: 15,
    marginLeft: 24,
    color: colors.black_424242,
  },
  menuContainer: {
    // paddingHorizontal: constant.vw(12),
    paddingBottom: constant.vh(53),
  },
  menuScroll: {},
  menuLabel: {
    fontSize: vw(14),
    color: colors.black_212121,
  },
  rightIconWrapper: {
    // marginLeft: vw(12),
  },
  spacer: {
    height: 0,
    borderWidth: 0.7,
    borderColor: "#8EA1AA1A",
    width: "88%",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 16,
    justifyContent: "space-between",
    // paddingVertical: vh(18),
  },
  loaderContainer: {
    minHeight: vh(400),
  },
});
