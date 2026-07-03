import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  paginationStyle: { marginBottom: vh(24) },
  flatlistStyle: { paddingBottom: vh(16) },
  mainContainerStyle: { flex: 1 },
  lowercontainer: {
    borderRadius: vw(6),
    paddingVertical: vh(8),
    paddingHorizontal: vw(10),
    backgroundColor: colors.white_FFFFFF,
  },
  learnMoreTextStyle: {
    color: colors.green_005151,
    fontSize: vw(12),
    fontFamily: FONTS.semibold,
  },
  descriptionStyle: {
    marginTop: vh(6),
    lineHeight: vh(22),
    color: colors.black,
    width: vw(300),
  },
  renderItemContainerStyle: {
    width: vw(348),
    height: vh(157),
    padding: vw(12),
    paddingTop: vh(17),
    backgroundColor: colors.yellow_E5FF1F,
    borderRadius: vw(8),
    marginTop: vh(14),
  },
});
