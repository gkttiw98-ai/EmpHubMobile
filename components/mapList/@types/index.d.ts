import { ViewStyle } from "react-native";

interface MapListProps {
  data: [];
  horizontal: boolean;
  containerStyle: ViewStyle;
  renderContentStyle: ViewStyle;
  contentContainerStyle: ViewStyle;
  listFooter: () => React.ReactNode;
  position: 'vertical' | 'horizontal';
  listEmptyContent?: () => React.ReactNode;
  renderItem: ({ item: unknown, index: number }) => React.ReactNode;
}
