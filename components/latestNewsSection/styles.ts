import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  buttonContainer: {
    width: "89%",
    borderRadius: vw(10),
    alignSelf: "center",
    paddingVertical: vh(15),
    backgroundColor: colors.green_DAEDE8,
  },
  renderItemStyle: {
    marginVertical: vh(20),
    borderBottomWidth: 1,
    borderColor: colors.skin_D5D6D6,
  },
  textStyle: { color: colors.green_005151 },
  flatlistStyle: {
    paddingHorizontal: vw(22),
    paddingVertical: vh(14),
  },
  contentContainerStyle: {
    backgroundColor: colors.white_FFFFFF,
    padding: vh(14),
    borderRadius: vw(6),
    // shadowColor: colors.black,
    // shadowOffset: { width: 0, height: 6 },
    // shadowOpacity: 0.08,
    // shadowRadius: 12,
    // elevation: 3,
  },
  labelStyle: {
    marginRight: vw(8),
    color: colors.black_424242,
  },
  viewAllStyle: {
    marginRight: vw(8),
    color: colors.black_212121,
  },
  mapContainerStyle: {},
  upperContainerStyle: { paddingHorizontal: vw(22), marginTop: vh(24) },
  spacerStyle: {
    borderBottomWidth: 1,
    marginVertical: vh(16),
    borderColor: colors.skin_E4E4E4,
  },
  errorUIstyle: { width: "88%", height: vh(290), marginTop: vh(14), marginBottom: vh(14) }
});
