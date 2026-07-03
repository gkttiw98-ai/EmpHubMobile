import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  sheetRoot: {
    flex: 1,
    paddingHorizontal: vw(16),
    paddingTop: vh(8),
    paddingBottom: vh(18),
    backgroundColor: colors.white_FFFFFF,
  },
  handle: {
    alignSelf: "center",
    width: vw(48),
    height: vh(4),
    borderRadius: vw(999),
    backgroundColor: colors.black_0000001A,
    marginTop: vh(4),
    marginBottom: vh(12),
  },
  title: {
    color: colors.black_424242,
    marginBottom: vh(20),
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: vh(22),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: vh(55),
    padding: vw(13),
    backgroundColor: "transparent",
  },
  rowSeparator: {
    borderBottomWidth: 0.8,
    borderBottomColor: colors.skin_E4E4E4,
  },
  rowSelected: {
    backgroundColor: colors.blue_00515112,
    borderRadius: vw(8),
  },
  rowPressed: {
    opacity: 0.85,
  },
  rowLabel: {
    flex: 1,
    lineHeight: 20,
    paddingRight: vw(8),
    color: colors.black_424242,
  },
  rowLabelSelected: {
    color: colors.green_005151,
  },
  checkIcon: {},
});
