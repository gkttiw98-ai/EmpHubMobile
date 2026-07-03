import { StyleSheet } from "react-native";
import { vw, vh } from "../../constant/dimensions";
import colors from "../../constant/colors";

export const VISIBLE_DOTS = 5;
export const DOT_SIZE = vw(5);
export const DOT_SPACING = vw(8);
export const DOT_STEP = DOT_SIZE + DOT_SPACING;
export const TRACK_RIGHT_PADDING = DOT_SIZE * 4;

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  window: {
    overflow: "hidden",
  },
  track: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    height: DOT_SIZE,
    marginRight: DOT_SPACING,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: '#005151CC',
  },
});
