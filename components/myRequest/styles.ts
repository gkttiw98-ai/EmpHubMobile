import FONTS from "../../utils/fonts";
import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  viewReqStyle: {
    width: "93%",
    padding: vw(13),
    marginTop: vh(4),
    borderRadius: vw(6),
    marginBottom: vh(12),
    alignSelf: "center",
    backgroundColor: colors.border_0051511A,
  },
  container: {
    flex: 1,
    // paddingBottom: 20
  },
  spacer: {
    width: "93%",
    borderBottomWidth: 1,
    borderColor: colors.black_0000001A,
  },
  flatlistContainer: {
    marginBottom: vw(20),
    borderRadius: vw(8),
    backgroundColor: colors.white_FFFFFF,
    marginHorizontal: vw(20),
    shadowColor: colors.black_424242,
    shadowOffset: { width: 2, height: 6 },
    shadowOpacity: 0.01,
    shadowRadius: 20,
    elevation: 10,
  },
  itemContainer: {
    minHeight: vh(104),
    maxHeight: vh(144),
    paddingVertical: vw(12),
    paddingHorizontal: vw(12),
  },
  capsuleTitleStyle: {
    fontSize: 12,
    color: colors.green_005151,
    fontFamily: FONTS.semibold,
  },
  capsuleStyle: {
    borderRadius: vw(6),
    paddingVertical: vh(6),
    paddingHorizontal: vw(10),
    backgroundColor: colors.blue_30CEBB1A,
  },
  listFooterBtnStyle: {
    width: "93%",
    padding: vw(12),
    alignSelf: "center",
    marginTop: vh(12),
    marginBottom: vh(20),
    borderRadius: vw(10),
    backgroundColor: colors.green_005151,
  },
  titleStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.white_FFFFFF,
  },
  viewDetail: {
    fontSize: 14,
    fontFamily: FONTS.semibold,
    color: colors.green_005151,
  },
  errorUImainContainer: {
    width: "90%",
    height: vh(300),
    marginTop: vh(24),
  },
  descStyle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: colors.black_13352C,
  },
  flatlistStyle: {
    paddingTop: vh(20),
    marginBottom: vh(10),
    flex: 1,
    //marginHorizontal: vw(20),

    // paddingBottom: vh(40),
  },
  flatlistContentContaineriOS: {
    flexGrow: 1,
  },
});
