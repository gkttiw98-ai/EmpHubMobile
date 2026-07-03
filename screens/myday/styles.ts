import FONTS from "../../utils/fonts";
import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  topTabContainerStyle: {
    marginTop: vh(7),
    borderBottomWidth: 1,
    paddingHorizontal: vw(22),
    borderColor: colors.cream_D9D9D9,
  },
  indicatorStyle: {
    marginTop: vh(18),
    height: vh(2),
    borderRadius: 10,
  },
  containerStyle: { borderColor: "transparent" },
  titleStyle: {
    fontSize: 14,
    marginLeft: vw(8),
    fontFamily: FONTS.semibold,
    color: colors.green_005151,
  },
  iconContainerStyle: { flexDirection: "row-reverse" },
  statusContainer: { width: "60%" },
  buttonContainer: {
    borderRadius: 6,
    paddingVertical: vh(10),
    paddingHorizontal: vw(16),
  },
});
