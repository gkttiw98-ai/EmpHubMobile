import { Platform, StyleSheet } from "react-native";
import colors from "../../constant/colors";
import FONTS from "../../utils/fonts";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    width: "100%",
    // minHeight: vh(320),
    paddingHorizontal: vw(24),
    backgroundColor: colors.white_FFFFFF,
  },
  header: {
    marginTop: vh(12),
  },
  tabs: {
    marginVertical: vh(24),
    width: "100%",
  },
  tabButton: {
    flexDirection: "column-reverse",
    borderWidth: 1,
    width: vw(104),
    height: vh(72),
    borderRadius: 6,
  },
  linkBox: {
    borderWidth: 1,
    borderColor: "#0000001A",
    minHeight: vh(46),
    borderRadius: 8,
    padding: vw(12),
  },
  text: {
    color: "#212121",
  },
  teamsBox: {
    marginTop: vh(6),
    fontSize: 14,
    fontFamily: FONTS.regular,
    borderWidth: 1,
    borderColor: "#0000001A",
    borderRadius: 8,
    padding: vw(12),
  },
  messageText: {
    lineHeight: vh(22),
  },
  input: {
    marginTop: vh(6),
    borderWidth: 1,
    borderColor: "#0000001A",
    borderRadius: 8,
    minHeight: vh(46),
    paddingHorizontal: vw(12),
    color: "#212121",
  },
  bodyInput: {
    maxHeight: vh(154),
    lineHeight: vh(22),
    paddingBottom: vh(Platform.OS === "ios" ? 20 : 8),
  },
  counter: {
    fontSize: 10,
    color: colors.green_005151,
    fontFamily: FONTS.regular,
    alignSelf: "flex-end",
    marginTop: vh(4),
    marginRight: vw(8),
  },
  cta: {
    borderRadius: 6,
    backgroundColor: colors.green_005151,
    paddingVertical: vh(11),
    marginTop: vh(20),
    marginBottom: vh(40),
  },
  ctaText: {
    fontFamily: FONTS.semibold,
    fontSize: 16,
    color: colors.white_FFFFFF,
  },
});
