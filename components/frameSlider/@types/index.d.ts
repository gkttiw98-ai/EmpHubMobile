import { StyleProp, ViewStyle } from "react-native";
import { Animated } from "react-native";
import type { ListRenderItem } from "react-native";

export interface FrameSliderProps {
  data?: any[] | any;
  flatlistStyle?: StyleProp<ViewStyle>;
  needHorizontalView?: boolean;
  needSlidingAnimation?: boolean;
  mainContainerStyle?: StyleProp<ViewStyle>;
  renderItem: ListRenderItem<any>;
  getItemAnimatedStyle?: (
    index: number,
    scrollX: Animated.Value,
    itemWidth: number,
  ) => any;
  flatlistContentStyle?: StyleProp<ViewStyle>;
  slidingPaginationContainer?: StyleProp<ViewStyle>;
  onSlideDirection?: (direction: "Next" | "Prev") => void;
}
