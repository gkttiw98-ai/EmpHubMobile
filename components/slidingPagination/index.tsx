import {
  styles,
  DOT_SIZE,
  DOT_STEP,
  VISIBLE_DOTS,
  TRACK_RIGHT_PADDING,
} from "./style";
import React from "react";
import { Animated } from "react-native";
import { vw } from "../../constant/dimensions";
import ContentWrapper from "../contentWrapper";
import type { SlidingPaginationProps } from "./@types";

const SlidingPagination: React.FC<SlidingPaginationProps> = ({
  count,
  scrollX,
  itemWidth,
  slidingPaginationContainer,
}) => {
  if (!count || !itemWidth) return null;

  const visibleCount = Math.min(count, VISIBLE_DOTS);
  const windowWidth = visibleCount * DOT_STEP;
  const totalTrackWidth = count * DOT_STEP + TRACK_RIGHT_PADDING;
  const currentIndex = Animated.divide(scrollX, itemWidth);

  const centeredOffset = Animated.subtract(
    Animated.multiply(currentIndex, DOT_STEP),
    windowWidth / 2 - DOT_STEP / 2,
  );

  const maxTranslate = Math.max(totalTrackWidth - windowWidth, 0);

  const clampedTranslate = centeredOffset.interpolate({
    inputRange: [-1000, 0, maxTranslate, maxTranslate + 1000],
    outputRange: [0, 0, maxTranslate, maxTranslate],
    extrapolate: "clamp",
  });

  const translateX = Animated.multiply(clampedTranslate, -1);

  const renderDot = (
    index: number,
    scrollX: Animated.Value,
    itemWidth: number,
  ) => {
    const inputRange = [
      (index - 2) * itemWidth,
      (index - 1) * itemWidth,
      index * itemWidth,
      (index + 1) * itemWidth,
      (index + 2) * itemWidth,
    ];

    const dotWidth = scrollX.interpolate({
      inputRange,
      outputRange: [
        DOT_SIZE,
        DOT_SIZE * 1,
        DOT_SIZE * 3.5,
        DOT_SIZE * 1,
        DOT_SIZE,
      ],
      extrapolate: "clamp",
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.25, 0.6, 1, 0.6, 0.25],
      extrapolate: "clamp",
    });

    return (
      <Animated.View
        key={index}
        style={[
          styles.dot,
          {
            width: dotWidth,
            opacity,
          },
        ]}
      />
    );
  };

  return (
    <ContentWrapper
      customStyle={[styles.container, slidingPaginationContainer]}
    >
      <ContentWrapper
        customStyle={[styles.window, { width: vw(windowWidth + 8) }]}
      >
        <Animated.View
          style={[
            styles.track,
            {
              width: totalTrackWidth,
              transform: [{ translateX }],
            },
          ]}
        >
          {Array.from({ length: count }).map((_, index) =>
            renderDot(index, scrollX, itemWidth),
          )}
        </Animated.View>
      </ContentWrapper>
    </ContentWrapper>
  );
};

export default SlidingPagination;
