import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    paddingHorizontal: vw(20),
    paddingBottom: vh(50),
  },
  row: {
    borderRadius: 10,
    paddingRight: vw(11),
  },
  rowSelected: {
    backgroundColor: colors.green_0051511A,
  },
  rowUnselected: {
    backgroundColor: colors.white_FFFFFF,
  },
  rowSeparator: {
    borderBottomWidth: 1,
    borderBottomColor: '#E4E4E4',
  },
  rowLabel: {
    paddingVertical: vh(17),
    paddingHorizontal: vw(8),
  },
  rowLabelSelected: {
    color: colors.green_005151,
  },
  rowLabelUnselected: {
    color: colors.black_212121,
  },
});
