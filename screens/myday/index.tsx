import React from "react";
import {
  BottomSheetView,
  BottomSheetModal,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";
import styles from "./styles";
import { Icons } from "../../assets";
import { useMyDay } from "./container";
import { TopTab } from "../../components/topTab";
import { InfoModal } from "../../components/infoModal";
import { CustomHeader } from "../../components/customHeader";
import ContentWrapper from "../../components/contentWrapper";
import { MyDaySection } from "../../components/myDaySection";
import { AddTaskModal } from "../../components/addTaskModal";
import { CustomButton } from "../../components/customButton";
import { MyDayCategoryDropdown } from "../../components/myDayCategoryDropdown";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

const MyDay = (props: { navigation: any }) => {
  const {
    task,
    open,
    filter,
    tabInfo,
    onChange,
    getCount,
    myDayTabs,
    forceUpdate,
    currItemIdx,
    onTaskPress,
    forceCallApi,
    navigatingTo,
    getCurrentTab,
    bottomSheetRef,
    openBottomSheet,
    addTaskbottomSheetRef,
    openAddTaskbottomSheet,
    closeAddTaskbottomSheet,
  } = useMyDay(props);

  const renderBackdrop = React.useCallback(
    (props) => (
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

  console.log("open the modal", open);

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.container}
    >
      <CustomHeader
        needSearchIcon
        screenName={"My day"}
        navigatingTo={navigatingTo}
        navigation={props.navigation}
        containerStyle={styles.containerStyle}
      />
      <ContentWrapper row between customStyle={styles.topTabContainerStyle}>
        <TopTab tabs={myDayTabs} getCurrentTab={getCurrentTab} />
        <InfoBottomSheet renderBackdrop={renderBackdrop} tabNumber={tabInfo} />
      </ContentWrapper>
      <MyDaySection
        getCount={getCount}
        activeTab={tabInfo}
        categoryItem={task}
        forceCall={forceUpdate}
        addTask={openAddTaskbottomSheet}
        dropdownBtnPress={openBottomSheet}
      />
      <BottomSheetModal
        snapPoints={["50%"]}
        ref={bottomSheetRef}
        enablePanDownToClose
        index={open?.dropdown}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView style={{ flex: 1 }}>
          <MyDayCategoryDropdown
            data={filter}
            currItemIdx={currItemIdx}
            onTaskPress={onTaskPress}
          />
        </BottomSheetView>
      </BottomSheetModal>
      <BottomSheetModal
        onChange={onChange}
        enableDynamicSizing
        enablePanDownToClose
        ref={addTaskbottomSheetRef}
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        backdropComponent={renderBackdrop}
        android_keyboardInputMode="adjustResize"
      >
        <BottomSheetView style={{ flex: 1 }}>
          <AddTaskModal
            selectedTask={task}
            forceCall={forceCallApi}
            closeAddSheet={closeAddTaskbottomSheet}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </ContentWrapper>
  );
};

const InfoBottomSheet = (props) => {
  const infoSheetRef = React.useRef(null);
  const [enable, setEnable] = React.useState(false);

  const closeInfoSheet = () => {
    infoSheetRef?.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const onInfoIconPress = () => {
    infoSheetRef?.current?.present();
    BottomSheetManager.open(infoSheetRef.current);
  };

  const onInfoSheetDismiss = () => {
    // setEnable(false);
  };

  const renderBackdrop = React.useCallback(
    (props) => (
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
    <React.Fragment>
      <CustomButton
        buttonDisabled={false}
        icon={Icons.InfoIcon as any}
        onButtonPress={onInfoIconPress}
      />
      {/* {enable && ( */}
      <BottomSheetModal
        index={0}
        ref={infoSheetRef}
        enablePanDownToClose
        onDismiss={onInfoSheetDismiss}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView>
          <InfoModal
            headline={"Info"}
            onCloseButtonPress={closeInfoSheet}
            description={
              props?.tabNumber == 0
                ? "View and track your meetings here."
                : "View and manage your Microsoft To Do tasks here."
            }
          />
        </BottomSheetView>
      </BottomSheetModal>
      {/* )} */}
    </React.Fragment>
  );
};
export default MyDay;
