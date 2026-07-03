import { ViewStyle } from "react-native";

interface CustomHeaderProps {
  title?: string;
  navigation?: any;
  avatarIcon?: string;
  screenName?: string;
  needBackIcon?: boolean;
  needSearchIcon: boolean;
  icon?: string | unknown;
  navigatingTo?: () => void;
  containerStyle?: ViewStyle;
  onLeftIconPress?: () => void;
}
