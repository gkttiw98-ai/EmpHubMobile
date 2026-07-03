import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  dscStyle: {
    lineHeight: 22,
    marginTop: vh(16),
    color: colors.green_13352C,
  },
  mainContainer: {
    backgroundColor: "white",
    borderRadius: 8,
  },
  btnContainer: {
    width: "90%",
    padding: vw(10),
    marginTop: vh(25),
    borderRadius: vw(10),
    backgroundColor: colors.green_005151,
  },
  btnTitleStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.white_FFFFFF,
  },
});
