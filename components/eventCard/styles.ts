import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw, width } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";
import { Platform } from "react-native";

export default StyleSheet.create({
  container: {
    backgroundColor: colors.white_FFFFFF,
    paddingHorizontal: vw(16),
    borderRadius: vw(10),
    width: vw(265),
  },
  topSubContainer: {
    paddingBottom: vh(16),
  },
  bottomSubContainer: {
    paddingHorizontal: vw(16),
    paddingTop: vh(16),
    paddingBottom: vh(20),
  },
  descStyle: {
    color: colors.black,
    lineHeight: vh(22),
    width: vw(233),
  },
  spacerStyle: {
    height: vw(52),
    width: vw(52),
    borderBottomLeftRadius: vw(10),
    borderBottomRightRadius: vw(10),
    backgroundColor: colors.green_DAEDE8,
  },
  labelStyle: {
    color: colors.green_13352C,
  },
  contentContainerStyle: { paddingHorizontal: vw(22) },
  lowerContainerStyle: { marginVertical: vh(16) },
  viewAllStyle: {
    marginRight: vw(8),
    color: colors.green_005151,
  },
  labelContainerStyle: {
    paddingHorizontal: vw(22),
  },
  dateCapsule: {
    paddingVertical: vh(6),
    borderRadius: vw(4),
    // maxWidth: 400,
    backgroundColor: colors.blue_30CEBB1A,
  },
  dateInfoStyle: {
    fontSize: 12,
    maxWidth: vw(200),
    fontFamily: FONTS.semibold,
    color: colors.green_005151,
  },
  category: {
    color: colors.green_005151,
    flex: 0.8,
    textAlign: "right",
  },

  calendarBadgeWrap: {
    position: "absolute",
    right: Platform.OS === "ios" ? vw(-6) : vw(-5),
    bottom: Platform.OS === "ios" ? vw(-6) : vw(-5),
    width: Platform.OS === "ios" ? vw(42) : vw(41),
    height: Platform.OS === "ios" ? vw(42) : vw(41),
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
  },
  innerContainerStyle: { padding: vw(16), flex: 1 },
  eventInfoStyle: {
    marginBottom: vh(5),
    minHeight: vh(40),
    lineHeight: vh(20),
    color: colors.black_212121,
  },
  platformRow: {
    width: "80%",
  },

  dateContainerStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  platformIcon: {
    marginRight: vw(6),
  },
  platformText: {
    color: colors.black_424242,
    width: "92%",
  },
  paginationContainer: {
    alignItems: "center",
  },
  paginationWindow: {
    overflow: "hidden",
  },
  paginationTrack: {
    flexDirection: "row",
    alignItems: "center",
  },
  paginationDot: {
    backgroundColor: "rgba(19, 53, 44, 0.18)",
  },
  paginationActiveDot: {
    position: "absolute",
    backgroundColor: "#13352CCC",
  },
  eventInfoContainer: {
    gap: vh(15),
  },
  imageBackgroundStyle: {
    paddingHorizontal: vw(19),
  },
  iconStyle: { marginRight: vw(4) },
  cardSurface: {
    position: "relative",
    flex: 1,
    backgroundColor: colors.white_FFFFFF,
    borderRadius: vw(6),
    overflow: "hidden",
  },
});
