import {
  Image,
  Animated,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React from "react";
import styles from "./style";
import { Icons } from "../../assets";
import { NUM_COLUMNS } from "./style";
import { TopAppItem } from "./@types";
import { useTopApplications } from "./container";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { CustomHeader } from "../../components/customHeader";

const TopApplications = () => {
  const {
    apps,
    rotate,
    goBack,
    currIdx,
    isLoading,
    navigation,
    setCurrIdx,
    itemLoading,
    checkDeepLinking,
    handleToggleStar,
    navigateToPopularSearches,
  } = useTopApplications();

  const renderTile = (app: TopAppItem, index: number) => {
    const total = apps.length;
    const lastRowStart = total - (total % NUM_COLUMNS || NUM_COLUMNS);
    const isFirstRow = index < NUM_COLUMNS;
    const isLastRow = index >= lastRowStart;
    const isLastColumn = (index + 1) % NUM_COLUMNS === 0;
    const Star = app.isStarred
      ? Icons.GreenStarIcon
      : Icons.transparentStarIcon;

    return (
      <ContentWrapper
        isDisabled={false}
        key={app?.id ?? index}
        onPress={() => checkDeepLinking(app)}
        customStyle={[
          styles.tile,
          isFirstRow && styles.tileFirstRow,
          isLastRow && styles.tileLastRow,
          isLastColumn && styles.tileLastColumn,
        ]}
      >
        {!app.default && (
          <ContentWrapper
            isDisabled={itemLoading}
            onPress={() => {
              setCurrIdx(index);
              handleToggleStar(app);
            }}
            customStyle={[
              styles.starWrapper,
              isFirstRow && styles.starWrapperFirstRow,
            ]}
          >
            <Animated.View style={{ transform: [{ rotate }] }}>
              <Star />
            </Animated.View>
          </ContentWrapper>
        )}
        <ContentWrapper customStyle={styles.tileIconCircle}>
          <Image
            resizeMode="contain"
            style={styles.tileIcon}
            source={{ uri: app?.appIconUrl ?? "" }}
          />
        </ContentWrapper>
        <TextWrapper
          h14
          align
          regular
          numberOfLines={2}
          title={app?.title ?? ""}
          style={styles.tileLabel}
        />
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.container}
    >
      <CustomHeader
        needBackIcon
        needSearchIcon
        navigation={navigation}
        onLeftIconPress={goBack}
        screenName="Top applications"
        navigatingTo={navigateToPopularSearches}
      />

      <ScrollView
        style={[styles.scroll]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ContentWrapper customStyle={styles.grid}>
          {apps?.map(renderTile)}
        </ContentWrapper>
      </ScrollView>
      {isLoading && (
        <ActivityIndicator size={"small"} style={StyleSheet.absoluteFill} />
      )}
    </ContentWrapper>
  );
};

export default TopApplications;
