import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    backgroundColor: colors.white_FFFFFF,
    paddingHorizontal: vw(16),
    borderRadius: vw(10),
    width: vw(265),
  },
  labelStyle: {
    color: colors.black_424242,
  },
  viewAllStyle: {
    marginRight: vw(8),
    color: colors.black_212121,
  },
  labelContainerStyle: {
    paddingHorizontal: vw(22),
  },
  flatlistContentStyle: { paddingRight: 0 },
  paginationContainer: { marginTop: vh(14)},
  loaderContainer: {  marginTop: vh(14) },
  errorUIstyle: { width: "88%", height: vh(174), marginTop: vh(14) },
  fetchIndicatorContainer: {
    marginTop: vh(14),
    minHeight: vh(174),
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});
