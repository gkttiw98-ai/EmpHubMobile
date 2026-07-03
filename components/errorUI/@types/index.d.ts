import { TextStyle, ViewStyle } from "react-native";

interface ErrorIUprops {
  icon?: any;
  dsc?: string;
  btnTitle?: string;
  descStyle?: TextStyle;
  needDscOnly?: boolean;
  needIconOnly?: boolean;
  innerContainer?: ViewStyle;
  onButtonPress?: () => void;
  buttonTitleStyle?: TextStyle;
  mainContainerStyle?: ViewStyle;
  buttonContainerStyle?: ViewStyle;
}
