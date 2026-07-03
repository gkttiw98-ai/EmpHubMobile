import React from "react";
import { FrameSliderProps } from "./@types";
import { vw } from "../../constant/dimensions";
import ContentWrapper from "../contentWrapper";
import SlidingPagination from "../slidingPagination";
import { Animated, StyleSheet, Dimensions } from "react-native";

export const FrameSlider = (props: FrameSliderProps) => {
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const { width: SCREEN_WIDTH } = Dimensions.get("window");
  const PADDING = vw(22);
  const CARD_WIDTH = SCREEN_WIDTH - 2 * PADDING;
  const itemWidth = CARD_WIDTH + PADDING;
  const currentIndexRef = React.useRef(0);

  const onMomentumScrollEnd = (e) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / itemWidth);

    const prevIndex = currentIndexRef.current;

    if (newIndex > prevIndex) {
      props.onSlideDirection?.("Next");
    } else if (newIndex < prevIndex) {
      props.onSlideDirection?.("Prev");
    }

    currentIndexRef.current = newIndex;
  };

  const renderSliderItem = (info: any) => {
    const content = props?.renderItem(info);
    if (!props?.getItemAnimatedStyle) return content;

    return (
      <Animated.View
        style={props.getItemAnimatedStyle(info.index, scrollX, itemWidth)}
      >
        {content}
      </Animated.View>
    );
  };

  return (
    <ContentWrapper customStyle={props.mainContainerStyle}>
      <Animated.FlatList
        decelerationRate="fast"
        scrollEventThrottle={16}
        data={props?.data ?? []}
        snapToInterval={itemWidth}
        style={props.flatlistStyle}
        renderItem={
          props.needSlidingAnimation ? renderSliderItem : props.renderItem
        }
        contentContainerStyle={[
          styles.contentContainerStyle,
          props.flatlistContentStyle,
        ]}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        horizontal={!props?.needHorizontalView}
        keyExtractor={(_, index) => String(index)}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
      />
      {!props?.needHorizontalView && props?.data?.length > 1 && (
        <ContentWrapper>
          <SlidingPagination
            scrollX={scrollX}
            itemWidth={itemWidth}
            count={props?.data?.length}
            slidingPaginationContainer={props?.slidingPaginationContainer}
          />
        </ContentWrapper>
      )}
    </ContentWrapper>
  );
};

const styles = StyleSheet.create({
  contentContainerStyle: { paddingHorizontal: vw(22) },
});
