import React from "react";
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import styles from "./styles";
import { Icons } from "../../assets";
import { Platform } from "react-native";
import { TopTab } from "../../components/topTab";
import { useRequestsContainer } from "./container";
import { InfoModal } from "../../components/infoModal";
import { CustomButton } from "../../components/customButton";
import { CustomHeader } from "../../components/customHeader";
import ContentWrapper from "../../components/contentWrapper";
import { ActivityIndicator, StyleSheet } from "react-native";
import { MyRequestSection } from "../../components/myRequest";
import { ReqInfoModal } from "../../components/requestInfoModal";

const RequestScreen = (props: { navigation: any }) => {
  const {
    data,
    loader,
    topTab,
    goBack,
    headline,
    onRefresh,
    refreshing,
    pressedItem,
    description,
    onItemPress,
    selectedTab,
    navigatingTo,
    onStatePress,
    infoSheetRef,
    onReqApproval,
    getCurrentTab,
    closeInfoSheet,
    bottomSheetRef,
    onInfoIconPress,
    onCrossIconPress,
    onViewMoreDetails,
    onInfoSheetDismiss,
    onSeeAllButtonPress,
    onBottomSheetDismiss,
  } = useRequestsContainer();

  const switchBtwUI = () => {
    switch (selectedTab) {
      case 0:
        return (
          <MyRequestSection
            refresh={refreshing}
            onRefresh={onRefresh}
            onItemPress={onItemPress}
            data={data?.request?.slice(0, 10)}
            onSeeAllButtonPress={onSeeAllButtonPress}
            errMsg={`You have no active requests at the\nmoment.`}
          />
        );
      case 1:
        return (
          <MyRequestSection
            needButton
            refresh={refreshing}
            onRefresh={onRefresh}
            onViewBtnPress={onReqApproval}
            data={data?.approval?.slice(0, 10)}
            onSeeAllButtonPress={onSeeAllButtonPress}
            errMsg={`You have no pending approvals at the\nmoment.`}
          />
        );
      default:
        return null;
    }
  };

  const renderBackdrop = React.useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        opacity={0.5}
        appearsOnIndex={0}
        pressBehavior="close"
        disappearsOnIndex={-1}
      />
    ),
    [],
  );

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.container}
    >
      <CustomHeader
        needSearchIcon
        needBackIcon
        screenName={"Request"}
        onLeftIconPress={goBack}
        navigatingTo={navigatingTo}
        navigation={props?.navigation}
        containerStyle={styles.containerStyle}
      />
      <ContentWrapper row between customStyle={styles.topTabContainerStyle}>
        <TopTab tabs={topTab} getCurrentTab={getCurrentTab} />
        <CustomButton
          buttonDisabled={false}
          icon={Icons.InfoIcon as any}
          onButtonPress={onInfoIconPress}
        />
      </ContentWrapper>
      {loader ? (
        <ActivityIndicator size={"large"} style={StyleSheet.absoluteFill} />
      ) : (
        switchBtwUI()
      )}
      <BottomSheetModal
        index={0}
        ref={bottomSheetRef}
        {...(selectedTab !== 0
          ? {
              enablePanDownToClose: Platform.OS === "ios",
              enableDynamicSizing: false,
              keyboardBlurBehavior: "restore" as const,
              snapPoints: ["70%"],
              android_keyboardInputMode: "adjustResize",
            }
          : {})}
        onDismiss={onBottomSheetDismiss}
        backdropComponent={renderBackdrop}
        keyboardBehavior={Platform.OS === "ios" ? "extend" : "interactive"}
      >
        <ReqInfoModal
          modalTitle={headline}
          item={pressedItem as any}
          selectedTab={selectedTab}
          onStatePress={onStatePress}
          onButtonPress={onViewMoreDetails}
          onCrossIconPress={onCrossIconPress}
        />
      </BottomSheetModal>
      <BottomSheetModal
        index={0}
        ref={infoSheetRef}
        enablePanDownToClose
        onDismiss={onInfoSheetDismiss}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView>
          <InfoModal
            headline={headline}
            description={description}
            onCloseButtonPress={closeInfoSheet}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </ContentWrapper>
  );
};

export default RequestScreen;
