import React from "react";
import moment from "moment";
import styles from "./styles";
import { useHomeContainer } from "./container";
import QuickActions from "../../components/quickActions";
import { YourSummary } from "../../components/yourSummary";
import { TextWrapper } from "../../components/textWrapper";
import { CustomHeader } from "../../components/customHeader";
import ContentWrapper from "../../components/contentWrapper";
import { Announcements } from "../../components/announcements";
import { UpcomingEvents } from "../../components/upcomingEvents";
import { ShareNewsModal } from "../../components/shareNewsModal";
import { Keyboard, RefreshControl, ScrollView } from "react-native";
import { LatestNewsSection } from "../../components/latestNewsSection";
import { FeaturedNewsSection } from "../../components/featuredNewsSection";
import { BottomSheetModal, BottomSheetBackdrop } from "@gorhom/bottom-sheet";

export const HomeScreen = (props: { navigation: any }) => {
  const {
    info,
    refreshing,
    refreshKey,
    outlookInfo,
    shareOption,
    navigatingTo,
    handleRefresh,
    bottomSheetRef,
    onCloseBottomSheet,
    onBottomSheetChange,
    onBottomSheetDismiss,
  } = useHomeContainer();

  console.log("info", info);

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

  React.useEffect(() => {
    const sub = Keyboard.addListener("keyboardDidHide", () => {
      bottomSheetRef.current?.snapToIndex(0);
    });
    return () => sub.remove();
  }, [bottomSheetRef]);

  const renderRefreshControl = () => {
    return <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />;
  };

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.mainContainer}
    >
      <CustomHeader
        needSearchIcon
        navigatingTo={navigatingTo}
        navigation={props?.navigation}
      />
      <ScrollView
        nestedScrollEnabled
        scrollEventThrottle={16}
        style={styles.innerContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
        key={refreshKey}
        refreshControl={renderRefreshControl()}
      >
        <ContentWrapper customStyle={styles.nameDateInfoStyle}>
          <TextWrapper
            h18
            semibold
            title={`Hi, ${info?.name?.split?.(" ")?.[0] ?? "N/A"}`}
            style={styles.nameStyle}
          />
          <TextWrapper
            h14
            regular
            title={moment().format("dddd, MMMM D")}
            style={styles.dateStyle}
          />
        </ContentWrapper>
        <Announcements />
        <YourSummary />
        <FeaturedNewsSection shareOption={shareOption} needSlidingAnimation />
        <QuickActions />
        <LatestNewsSection
          shareOption={shareOption}
          throughWhichScreen={"HOME"}
        />
        <UpcomingEvents needSlidingAnimation />
      </ScrollView>
      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={["70%"]}
        keyboardBehavior="extend"
        enableDynamicSizing={true}
        keyboardBlurBehavior="restore"
        onChange={onBottomSheetChange}
        onDismiss={onBottomSheetDismiss}
        backdropComponent={renderBackdrop}
        android_keyboardInputMode="adjustResize"
      >
        <ShareNewsModal
          shareInfo={outlookInfo}
          closeSheet={onCloseBottomSheet}
        />
      </BottomSheetModal>
    </ContentWrapper>
  );
};
