interface ViewWrapperProps {
  pointerEvents?: "box-none" | "none" | "box-only" | "auto";
  row?: boolean;
  onPress?: any;
  self?: boolean;
  hitSlop?: any;
  wrap?: boolean;
  white?: boolean;
  black?: boolean;
  center?: boolean;
  around?: boolean;
  evenly?: boolean;
  between?: boolean;
  activeOpacity?: any;
  rowReverse?: boolean;
  isDisabled?: boolean;
  alignStart?: boolean;
  children?: ReactNode;
  defaultShadow?: boolean;
  justifyCenter?: boolean;
  alignSelfStart?: boolean;
  needNotchInset?: boolean;
  needLinearGradientView?: boolean;
  customStyle?: StyleProp<ViewStyle>;
}
