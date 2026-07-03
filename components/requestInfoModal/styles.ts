import FONTS from "../../utils/fonts";
import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  spacer: {
    width: "100%",
    borderBottomWidth: 1,
    marginVertical: vh(16),
    borderColor: "#0000001A",
  },
  capsuleStyle: {
    borderRadius: vw(6),
    paddingVertical: vh(6),
    paddingHorizontal: vw(10),
    backgroundColor: colors.blue_30CEBB1A,
  },
  headingStyle: {
    color: colors.grey_757575,
  },
  container: {
    // height: 400,
    marginTop: vh(30),
    paddingHorizontal: vw(20),
    backgroundColor: colors.white_FFFFFF,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tagsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  titleStyle: {
    fontSize: 12,
    fontFamily: FONTS.semibold,
    color: colors.green_005151,
  },

  ticketStyle: {
    fontSize: 12,
    color: colors.green_005151,
    fontFamily: FONTS.semibold,
  },

  priorityTag: {
    marginLeft: vw(10),
    backgroundColor: "#0051511A",
  },

  title: {
    width: "90%",
    marginVertical: vh(10),
    color: "#000",
  },

  description: {
    width: "90%",
    marginBottom: vh(10),
    color: colors.black_424242,
  },

  timeText: {
    width: "90%",
    marginBottom: vh(10),
    color: colors.black_424242,
  },

  infoContainer: {
    width: "90%",
    marginTop: vh(10),
    flexDirection: "row",
    justifyContent: "space-between",
  },

  fieldItem: {
    marginBottom: vh(18),
  },

  valueText: {
    marginTop: vh(6),
  },

  approvalBox: {
    borderWidth: 1,
    marginTop: vh(7),
    borderRadius: 8,
    borderColor: "#0000001A",
    flexDirection: "row",
  },

  approvalBtn: {
    width: "50%",
    paddingHorizontal: vw(16),
    paddingVertical: vh(12),
    borderColor: "#0000001A",
  },

  approvalBtnDivider: {
    borderRightWidth: 1,
  },

  approvalText: {
    marginLeft: vw(10),
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.black_212121,
  },

  reverseRow: {
    flexDirection: "row-reverse",
    alignSelf: "flex-start",
  },

  ctaBtn: {
    padding: vh(13),
    borderRadius: 8,
    marginTop: vh(15),
    marginBottom: vh(40),
    backgroundColor: colors.green_005151,
  },

  ctaText: {
    fontSize: 14,
    color: colors.white_FFFFFF,
    fontFamily: FONTS.semibold,
  },

  submitBtnStyle: {
    borderWidth: 1,
    marginBottom: 0,
    marginTop: vh(30),
    backgroundColor: colors.white_FFFFFF,
  },

  commentStyle: {
    padding: vw(15),
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.black_0000001A,
    maxHeight: vh(75) 
  },

  commentTxtStyle: { marginTop: vh(15), marginBottom: vh(7) },
});
