import { StyleSheet } from "react-native";
import constant from "../../constant";
import colors from "../../constant/colors";

const DIGIT_H = constant.vh(28) || 28;
const DIGIT_W = constant.vw(14) || 14;

export const DIGIT_HEIGHT = DIGIT_H;
export const DIGIT_WIDTH = DIGIT_W;

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  wrap: { height: DIGIT_H, width: DIGIT_W, overflow: "hidden" },
  digit: {
    height: DIGIT_H,
    width: DIGIT_W,
    justifyContent: "center",
    alignItems: "center",
  },
  count: {
    color: colors.text_182230,
    fontSize: constant.vw(20),
  },
});
