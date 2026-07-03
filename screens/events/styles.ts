import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  mainContainer: { flex: 1 },
  itemContainerStyle: { marginBottom: vh(16) },
  flatlistContentStyle: { paddingBottom: vh(150) },
  categoryFilterButton: {
    alignSelf: "stretch",
    marginTop: vh(8),
    marginBottom: vh(4),
    marginHorizontal: vw(20),
    minHeight: vh(42),
    backgroundColor: colors.white_FFFFFF,
    borderRadius: vw(6),
    padding: vw(10),
    justifyContent: "center",
  },
  categoryFilterIconRow: {
    width: "100%",
    justifyContent: "space-between",
  },
  categoryFilterLabel: {
    color: colors.green_005151,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  categoryPrefix: {
    color: colors.black_424242,
    fontFamily: FONTS.regular,
  },
  categoryValue: {
    color: colors.black_212121,
    fontFamily: FONTS.semibold,
    width: vw(220),
  },

  bottomSheetView: {
    flex: 1,
  },
});
