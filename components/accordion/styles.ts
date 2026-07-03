import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  mainContainer: {
    marginTop: vh(16),
    borderRadius: vw(8),
    paddingVertical: vh(16),
    paddingHorizontal: vw(12),
    backgroundColor: colors.white_FFFFFF,
  },
  buttonContainerStyle: {
    width: "80%",
  },
  childrenStyle: {
    marginTop: vh(12),
    // shadowColor: "#000",
    // shadowOffset: {
    //   width: 0,
    //   height: 4, // pushes shadow downward
    // },
    // shadowOpacity: 0.2,
    // shadowRadius: 6,

    // elevation: 6,
  },
  iconStyle: {
    height: vh(18),
    flex: 0.6,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  textStyle: { alignSelf: "flex-start" },
});
