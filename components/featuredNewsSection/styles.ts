import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  descriptionStyle: {},
  lowerContainerStyle: {},
  contentContainerStyle: {},
  boxContainerStyle: { width: vw(348), height: vw(290) },
  headerContainer: {
    marginTop: vh(28),
    paddingHorizontal: vw(22),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: colors.black_424242,
  },
  mainContainerStyle: {
    marginTop: vh(14),
  },
  errorUIstyle: { width: "88%", height: vh(290), marginTop: vh(14) }
});
