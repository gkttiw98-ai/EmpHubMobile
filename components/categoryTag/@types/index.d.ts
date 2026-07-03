import { TextStyle, ViewStyle } from "react-native";

interface CategoryTagProps {
  title: string;
  titleStyle?: TextStyle;
  customTagStyle?: ViewStyle;
  restrictFlexStart?: boolean;
}
