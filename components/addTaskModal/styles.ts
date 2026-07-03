import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import FONTS from "../../utils/fonts";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  textInputContainer: {
    borderWidth: 1,
    marginTop: vh(6),
    // lineHeight: vh(22),
    borderRadius: 8,
    paddingVertical: vh(11),
    paddingHorizontal: vw(10),
    borderColor: colors.skin_E4E4E4,
    minHeight: vh(120),
    maxHeight: vh(140),
  },
  addButtonStyle: {
    borderRadius: vw(4),
    paddingVertical: vh(8),
    paddingHorizontal: vw(10),
    backgroundColor: colors.green_005151,
  },
  addTextStyle: {
    fontSize: 12,
    fontFamily: FONTS.semibold,
    color: colors.white_FFFFFF,
  },
  mainContainer: {
    paddingHorizontal: vw(24),
    paddingBottom: vh(50),
    marginTop: vh(20),
  },
  taskDropdownStyle: {
    borderRadius: 8,
    padding: 12,
    backgroundColor: colors.white_FFFFFF,
    borderWidth: 1,
    borderColor: colors.skin_E4E4E4,
  },
  dropdownStyle: {
    position: "absolute",
    top: "38%",
    left: "7%",
    width: "100%",
    backgroundColor: colors.white_FFFFFF,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    elevation: 14,
  },
});
