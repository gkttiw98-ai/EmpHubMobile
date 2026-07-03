import { TextStyle, ViewStyle } from "react-native";

export interface Item {
  tag: string;
  date: string;
  name: string;
  title: string;
  imageUrl: string;
  imageProxyUrl: string;
}

export interface RenderItemTypes {
  item: Item;
}

export interface LatestNewsProps extends RenderItemTypes {
  needTag?: boolean;
  renderIconArr?: any;
  horizontal?: boolean;
  boxStyle?: ViewStyle;
  onNewsPress?: () => void;
  shareOption?: () => void;
  bottomSectionPress?: () => void;
  customIconContainer?: any;
  customTagStyle?: ViewStyle;
  newsImageStyle?: ViewStyle;
  customNewsInfoStyle?: ViewStyle;
  lowerContainerStyle?: ViewStyle;
  customNewsDescriptionStyle?: TextStyle;
}
