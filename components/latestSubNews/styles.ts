import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  mainContainer: {
    // backgroundColor: 'red',
  },
  imageStyle: {
    borderRadius: 8,
    width: vw(125),
    // height: "auto",
    height: vh(70),
    // borderWidth: 1,
  },
  containerTagTitleStyle: {
    width: "61%",
    paddingHorizontal: vw(10),
    // marginBottom: 2,
  },
  titleStyle: {
    width: vw(180),
    marginTop: vh(4),
    lineHeight: vh(22),
    color: colors.black_212121,
  },
  dateStyle: {
    color: colors.black_212121,
    maxWidth: vw(150),
    width: "45%",
  },

  tagStyle: {
    maxWidth: vw(175),
    color: colors.green_005151,
  },
  spacer: {
    borderWidth: 1,
    backgroundColor: colors.green_005151,
    height: vw(4),
    width: vw(4),
    borderRadius: "50%",
  },
  numberStyle: { marginLeft: vw(5), color: colors.black_424242 },
  actionContainerStyle: { marginTop: vh(10) },
  lowerContainerStyle: { width: "40%" },
});
