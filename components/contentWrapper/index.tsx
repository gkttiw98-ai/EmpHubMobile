import React from "react";
import {
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";

import colors from "../../constant/colors";

const GRADIENT_COLORS = [
  "rgba(58, 215, 197, 0.1)",
  "rgba(58, 215, 197, 0.1)",
  "rgba(211, 211, 211, 0.1)",
  "rgba(211, 211, 211, 0.1)",
  "rgba(211, 211, 211, 0.1)",
  "rgba(211, 211, 211, 0.2)",
];

const ContentWrapper = (props: ViewWrapperProps) => {
  const {
    self,
    row,
    wrap,
    center,
    around,
    evenly,
    between,
    hitSlop,
    children,
    rowReverse,
    customStyle,
    alignSelfStart,
    pointerEvents,
    isDisabled = true,
    onPress = () => {},
    activeOpacity = 0.7,
    needLinearGradientView,
    needNotchInset,
    ...rest
  } = props;

  const { top } = useSafeAreaInsets();

  const common: StyleProp<ViewStyle> = [
    wrap && { flexWrap: "wrap" },

    self && { alignSelf: "center" },
    alignSelfStart && { alignSelf: "flex-start" },

    row && { flexDirection: "row" },
    rowReverse && { flexDirection: "row-reverse" },

    center && { alignItems: "center" },
    props.alignStart && { alignItems: "flex-start" },

    around && { justifyContent: "space-around" },
    evenly && { justifyContent: "space-evenly" },
    between && { justifyContent: "space-between" },
    props.justifyCenter && { justifyContent: "center" },

    props.white && { backgroundColor: "#ffffff" },
    props.black && { backgroundColor: "#000000" },

    props.defaultShadow && {
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },

    customStyle,
  ];

  const insetStyle: ViewStyle | undefined = needNotchInset
    ? { flex: 1, paddingTop: top }
    : undefined;

  const content =
    insetStyle != null ? (
      <View style={insetStyle}>{children}</View>
    ) : (
      children
    );

  if (needLinearGradientView) {
    return (
      <LinearGradient style={common} colors={GRADIENT_COLORS}>
        {content}
      </LinearGradient>
    );
  }

  return (
    <TouchableOpacity
      {...rest}
      style={common}
      hitSlop={hitSlop}
      onPress={onPress}
      activeOpacity={activeOpacity}
      disabled={isDisabled}
      pointerEvents={pointerEvents}
    >
      {content}
    </TouchableOpacity>
  );
};

export default ContentWrapper;
