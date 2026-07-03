import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import { Animated } from "react-native";
import { useEventContainer } from "./container";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { CustomHeader } from "../../components/customHeader";
import { CustomButton } from "../../components/customButton";
import { UpcomingEvents } from "../../components/upcomingEvents";
import { CategoryInfoModal } from "../../components/categoryInfoModal";
import { BottomSheetModal, BottomSheetBackdrop } from "@gorhom/bottom-sheet";

export const Events = (props: { navigation: any }) => {
  const {
    onGoBack,
    onDismiss,
    iconRotate,
    categories,
    navigatingTo,
    bottomSheetRef,
    selectedCategory,
    onSelectCategory,
    onCategoryButtonPress,
  } = useEventContainer();

  const CategoryDropdownIcon = (iconProps: { style?: any }) => (
    <Animated.View
      style={[
        iconProps?.style,
        {
          transform: [
            {
              rotate: iconRotate.interpolate({
                inputRange: [0, 1],
                outputRange: ["0deg", "180deg"],
              }),
            },
          ],
        },
      ]}
    >
      <Icons.DropdownMenu />
    </Animated.View>
  );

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

  const titleNode = () => {
    return (
      <ContentWrapper row center>
        <TextWrapper
          title="Category : "
          style={[styles.categoryFilterLabel, styles.categoryPrefix]}
        />
        <TextWrapper
          semibold
          numberOfLines={1}
          title={selectedCategory}
          style={[styles.categoryFilterLabel, styles.categoryValue]}
        />
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.mainContainer}
    >
      <CustomHeader
        needBackIcon
        needSearchIcon
        screenName={"Upcoming events"}
        onLeftIconPress={onGoBack}
        navigatingTo={navigatingTo}
        navigation={props?.navigation}
      />
      <CustomButton
        defaultShadow
        buttonDisabled={false}
        titleNode={titleNode()}
        icon={CategoryDropdownIcon}
        onButtonPress={onCategoryButtonPress}
        containerStyle={styles.categoryFilterButton}
        customTextStyle={styles.categoryFilterLabel}
        iconNtextContainerStyle={styles.categoryFilterIconRow}
      />
      <UpcomingEvents
        defaultShadow
        needHorizontalView
        showFetchIndicator
        disableViewAllSection
        category={selectedCategory}
        ItemContainerStyle={styles.itemContainerStyle}
        flatlistContentStyle={styles.flatlistContentStyle}
      />
      <BottomSheetModal
        index={0}
        ref={bottomSheetRef}
        snapPoints={["60%"]}
        enablePanDownToClose
        onDismiss={onDismiss}
        enableDynamicSizing={false}
        backdropComponent={renderBackdrop}
      >
        <CategoryInfoModal
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
      </BottomSheetModal>
    </ContentWrapper>
  );
};
