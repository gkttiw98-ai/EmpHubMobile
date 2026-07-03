import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  paginationStyle: { marginBottom: vh(24) },
  flatlistStyle: { paddingBottom: vh(16) },
  mainContainerStyle: { flex: 1, paddingHorizontal: vw(12), marginTop: vh(10) },
  lowercontainer: {
    borderRadius: vw(6),
    paddingVertical: vh(8),
    paddingHorizontal: vw(10),
    backgroundColor: colors.green_0051511A,
  },
  learnMoreTextStyle: {
    color: colors.green_005151,
    fontSize: vw(12),
    fontFamily: FONTS.semibold,
  },
  descriptionStyle: {
    marginTop: vh(6),
    lineHeight: vh(22),
    color: colors.grey_757575,
    width: vw(300),
  },
  renderItemContainerStyle: {
    width: vw(348),
    minHeight: vh(170),
    paddingBottom: vw(12),
    backgroundColor: colors.white_FFFFFF,
    borderRadius: vw(6),
    marginTop: vh(14),
  },
  announcementUpperStyle: {
    paddingVertical: vh(8),
    paddingHorizontal: vw(12),
    backgroundColor: colors.green_005151,
  },
});
