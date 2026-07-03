import { Platform, StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
  },
  contentContainerStyle: { paddingBottom: vh(Platform.OS == 'ios' ? 150 : 130) },
  nameStyle: { color: colors.black_212121 },
  dateStyle: { marginTop: vh(6), color: colors.grey_757575, marginBottom: vh(10) },
  nameDateInfoStyle: { paddingHorizontal: vw(22), marginTop: vh(14) },
  sqaureImgStyle: {
    position: "absolute",
    right: "27%",
    top: Platform.OS !== "ios" ? "3%" : "8%",
  },
});
