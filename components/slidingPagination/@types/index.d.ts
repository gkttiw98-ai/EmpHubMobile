import type { Animated, ViewStyle } from "react-native";

export interface SlidingPaginationProps {
  count: number;
  itemWidth: number;
  scrollX: Animated.Value;
  slidingPaginationContainer: ViewStyle | any;
}

