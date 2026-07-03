import { StyleProp, ViewStyle, TextStyle } from "react-native";

export interface CommonHeaderProps {
  title?: string;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightIcons?: Array<{
    icon: JSX.Element;
    onPress?: () => void;
  }>;
  leftIcon?: any;
}
