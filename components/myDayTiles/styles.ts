import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  container: {
    marginTop: vh(18),
    width: "89%",
    flex: 0.84,
  },

  taskButton: {
    justifyContent: "space-between",
    padding: vw(15),
    borderRadius: 8,
    backgroundColor: colors.white_FFFFFF,
  },

  taskText: {
    fontSize: 14,
    fontFamily: FONTS.semibold,
  },

  listContainer: {
    backgroundColor: colors.white_FFFFFF,
    borderRadius: 8,
    paddingTop: vh(13),
    paddingBottom: vh(15),
  },

  itemContainer: {
    paddingHorizontal: vw(13),
  },

  divider: {
    borderBottomWidth: 1,
    marginVertical: vh(13),
    borderColor: colors.skin_D5D6D6,
  },

  leftSection: {
    minWidth: "70%",
  },

  timeContainer: {
    marginRight: vw(20),
  },

  text: {
    color: colors.black,
  },

  joinButton: {
    backgroundColor: colors.green_0051511A,
    paddingHorizontal: vw(12),
    paddingVertical: vh(8),
    borderRadius: vw(4),
  },

  joinText: {
    fontSize: 12,
    color: colors.green_005151,
    fontFamily: FONTS.semibold,
  },
  listFooterBtnStyle: {
    width: "93%",
    padding: vw(12),
    marginTop: vh(12),
    alignSelf: "center",
    borderRadius: vw(10),
    backgroundColor: colors.green_005151,
  },
  titleStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.white_FFFFFF,
  },
  heading: {},
  timerTimeStyle: {
    fontSize: 12,
    maxWidth: vw(200),
    color: colors.green_005151,
    fontFamily: FONTS.semibold,
  },
  tagStyle: {
    backgroundColor: colors.blue_30CEBB1A,
    borderRadius: 4,
    marginBottom: vh(13),
  },
});
