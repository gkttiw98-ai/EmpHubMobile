import { Keyboard, Platform, RefreshControl, ScrollView } from "react-native";
import colors from "../../constant/colors";
import { vh } from "../../constant/dimensions";
import { useNewsContainer } from "./container";
import ContentWrapper from "../../components/contentWrapper";
import { CustomHeader } from "../../components/customHeader";
import { ShareNewsModal } from "../../components/shareNewsModal";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";
import { LatestNewsSection } from "../../components/latestNewsSection";
import { FeaturedNewsSection } from "../../components/featuredNewsSection";
import React from "react";

export const News = (props: { navigation: unknown }) => {
  const {
    scrollRef,
    shareOption,
    outlookInfo,
    bottomSheetRef,
    onCloseBottomSheet,
    onBottomSheetDismiss,
    onBottomSheetChange,
    refreshing,
    handleRefresh,
    refreshKey,
    handleScroll,
  } = useNewsContainer();


  React.useEffect(() => {
    
    const sub = Keyboard.addListener("keyboardDidHide", () => {
      bottomSheetRef.current?.snapToIndex(0);
    });
    return () => sub.remove();
  }, [bottomSheetRef]);


  const renderRefreshControl = () => {
    return (
      <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
    );
  };

  const renderBackdrop = React.useCallback(
    (props) => (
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

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={{ flex: 1,}}
    >
      <CustomHeader
        screenName={"News"}
        needSearchIcon
        navigatingTo={() => {
          props?.navigation?.navigate("PopularSearches");
        }}
        navigation={props?.navigation}
      />
      <ScrollView
        ref={scrollRef}
        key={refreshKey}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={renderRefreshControl()}
        contentContainerStyle={{ paddingBottom: vh(110) }}
      >
        <FeaturedNewsSection shareOption={shareOption} needSlidingAnimation />
        <LatestNewsSection shareOption={shareOption} />
      </ScrollView>
      <BottomSheetModal
        ref={bottomSheetRef}
        onDismiss={onBottomSheetDismiss}
        onChange={onBottomSheetChange}
        android_keyboardInputMode="adjustResize"
        keyboardBehavior="extend"
        snapPoints={["70%"]}
        enableDynamicSizing={true}
        keyboardBlurBehavior="restore"
        backdropComponent={renderBackdrop}
      // index={0}
      // ref={bottomSheetRef}
      // snapPoints={["60%"]}
      // enableDynamicSizing={false}
      // enablePanDownToClose
      // android_keyboardInputMode="adjustResize"
      // keyboardBehavior={Platform.OS === "ios" ? "extend" : "interactive"}
      // keyboardBlurBehavior="restore"
      // backdropComponent={renderBackdrop}
      >
        <ShareNewsModal
          shareInfo={outlookInfo}
          closeSheet={onCloseBottomSheet}
        />
      </BottomSheetModal>
    </ContentWrapper>
  );
};
