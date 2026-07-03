import type { ViewStyle } from "react-native";

export interface RenderItemTypes {
  item: any;
  index: number;
}

export interface UpcomingEventsProps {
  data?: any;
  category?: string;
  needHorizontalView?: boolean;
  needSlidingAnimation?: boolean;
  ItemContainerStyle?: ViewStyle;
  flatlistContentStyle?: ViewStyle;
  renderItemContainerStyle?: ViewStyle | ViewStyle[];
  disableViewAllSection?: boolean;
  verticalStability?: "HOME" | "DEFAULT";
  showFetchIndicator?: boolean;
}
