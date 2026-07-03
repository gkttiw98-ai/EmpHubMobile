import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  BackHandler,
  Keyboard,
  View,
  StyleSheet,
  Dimensions,
} from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFooter,
} from "@gorhom/bottom-sheet";
import { Portal, PortalHost } from "@gorhom/portal";
import constant from "../constant";

const { height: screenHeight, width: screenWidth } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    backgroundColor: constant.colors.white_FFFFFF,
    borderTopWidth: 1,
    borderTopColor: constant.colors.white_FFFFFF, // your border color
    borderTopLeftRadius: constant.vw(16),
    borderTopRightRadius: constant.vw(16),
  },
  indicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#DADADA",
    marginTop: 8,
  },
  subScrollContainer: {
    zIndex: 1,
  },
  subContainer: {
    zIndex: 1,
  },
  handleContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  handleLine: {
    width: constant.vw(134),
    height: constant.vw(5),
    borderRadius: 2,
    backgroundColor: "rgba(24, 24, 24, 0.1)",
  },
});

const ADBottomSheet = (props) => {
  const {
    children,
    customBackgroundStyle = {},
    customIndicatorStyle = {},
    isBackdropDisable = false,
    isSheetOpen,
    onSheetClose,
    sheetRef,
    snapPoints,
  } = props;
  const isClosedRef = useRef(false);

  const handleClose = () => {
    if (onSheetClose) {
      onSheetClose();
    }
    isClosedRef.current = true;
  };

  const renderBackgroundComponent = (props) => {
    const { style } = props;
    return <View style={[styles.container, style]} />;
  };

  // handle action on back click
  const handleBackPress = () => {
    if (!isBackdropDisable) {
      sheetRef?.current?.close();
      handleClose();
    }
    return true;
  };

  // update snap index
  const handleSnapPress = useCallback(
    (index) => {
      sheetRef?.current?.snapToIndex(index);
    },
    [sheetRef],
  );

  // dismiss keyboard
  const keyboardAction = () => {
    Keyboard.dismiss();
    handleSnapPress(-1);
  };

  // render backdrop component
  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        onPress={keyboardAction}
        pressBehavior={isBackdropDisable ? "none" : "close"}
      />
    ),
    [],
  );

  const renderFooter = useCallback(
    (props) => (
      <View />
      // <BottomSheetFooter {...props} bottomInset={0}>
      //   {/* {footerComponent()} */}
      // </BottomSheetFooter>
    ),
    [],
  );

  useEffect(() => {
    if (!isClosedRef.current) {
      BackHandler.addEventListener("hardwareBackPress", handleBackPress);
    }

    // return () => {
    //   BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    // };
  }, [isClosedRef]);

  const renderDefaultHandle = () => {
    return (
      <View style={styles.handleContainer}>
        <View style={styles.handleLine} />
      </View>
    );
  };

  return (
    <Portal>
      <BottomSheet
        ref={sheetRef}
        index={isSheetOpen ? 0 : -1}
        backdropComponent={renderBackdrop}
        backgroundComponent={renderBackgroundComponent}
        backgroundStyle={customBackgroundStyle}
        snapPoints={snapPoints}
        //animateOnMount={true}
        enablePanDownToClose
        handleIndicatorStyle={[styles.indicator, customIndicatorStyle]}
        handleComponent={renderDefaultHandle}
        //enableContentPanningGesture={isPanningEnabled}
        // enableHandlePanningGesture={true}
        enableDynamicSizing={false}
        //footerComponent={renderFooter}
        //keyboardBehavior={'interactive'}
        //keyboardBlurBehavior={'restore'}
        onClose={handleClose}
      >
        {children}
      </BottomSheet>
    </Portal>
  );
};

export default ADBottomSheet;
