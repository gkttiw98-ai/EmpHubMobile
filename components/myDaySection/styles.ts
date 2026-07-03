import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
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
    marginRight: vw(24),
  },

  text: {
    color: colors.black,
  },

  joinButton: {
    backgroundColor: colors.green_DAEDE8,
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
    marginTop: vh(18),
    alignSelf: "center",
    borderRadius: vw(10),
    backgroundColor: colors.green_005151,
  },
  titleStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.white_FFFFFF,
  },
  topTabContainerStyle: {
    marginTop: vh(7),
    borderBottomWidth: 1,
    paddingHorizontal: vw(22),
    borderColor: colors.cream_D9D9D9,
  },
  indicatorStyle: {
    marginTop: vh(18),
    height: vh(2),
    borderRadius: 10,
  },
  containerStyle: { borderColor: "transparent" },
  addTaskStyle: {
    fontSize: 14,
    marginLeft: vw(8),
    fontFamily: FONTS.semibold,
    color: colors.green_005151,
  },
  iconContainerStyle: { flexDirection: "row-reverse" },
  statusContainer: { width: "60%" },
  buttonContainer: {
    borderRadius: 6,
    paddingVertical: vh(10),
    paddingHorizontal: vw(16),
  },
  buttonTitleStyle: {
    fontSize: 14,
    padding: vw(5),
    fontFamily: FONTS.regular,
    color: colors.white_FFFFFF,
  },
  descStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.black_13352C,
  },
  
  listContaineriOS:{
    flex:1
  },
  errorUIcontainer: { height: vh(350),width:"98%",marginTop: vh(3),  },
  innerContainer: { width: "100%" }
});
