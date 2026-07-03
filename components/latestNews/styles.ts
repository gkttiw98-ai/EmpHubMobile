import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  mainContainer: {
    padding: vw(12),
    borderRadius: 6,
    backgroundColor: colors.white_FFFFFF,
  },
  imageContainerStyle: {
    flex: 0.92,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.grey_e2ecec,
  },
  imageUrlStyle: {},
  tagStyle: {},
  newsInfoStyle: {},
  newsDescriptionStyle: {
    lineHeight: 20,
  },
  dateStyle: {},
  tagContainerStyle: {
    top: 0,
    right: 0,
    borderRadius: 0,
    position: "absolute",
    paddingHorizontal: vw(7),
    backgroundColor: colors.yellow_E5FF1F,
  },
  innerContainerStyle: { flex: 1 },
  featuredTag: { fontSize: vw(12), fontFamily: FONTS.regular },
  containerStyle: { marginTop: vh(15), marginBottom: vh(5) },
  rightLowerStyle: { width: "16%", marginRight: vw(10) },
});
