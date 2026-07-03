import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    padding: vw(8),
    borderRadius: vw(14),
    backgroundColor: colors.skin_EBDCCD,
  },
  titleStyle: {
    maxWidth: vw(165),
    color: colors.black_212121
  },
});
