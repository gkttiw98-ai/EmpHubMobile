import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FCF4EE",
    // backgroundColor: colors.skin_F5E6DC,
  },
  container: {
    flex: 1,

    paddingTop: vh(0),
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FCF4EE",
    padding: vw(25),
  },
  profileImage: {
    width: vw(60),
    height: vw(60),
    overflow: "hidden",
    marginRight: vw(16),
    borderRadius: vw(30),
    backgroundColor: colors.grey_EFEFF1,
  },
  nameEmailContainer: {
    flex: 1,
  },
  name: {
    color: colors.text_182230,
    marginBottom: vh(10),
    width: vw(180),
  },
  email: {
    color: colors.black_424242,
    marginBottom: vh(10),
    width: vw(180),
  },
  viewAccount: {
    color: colors.green_005151,
  },
  menuContainer: {
    marginTop: vh(8),
    flex: 1,
    backgroundColor: colors.skin_F5E6DC,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: vh(23),
    paddingHorizontal: vw(20),
    borderRadius: vw(8),
  },
  menuLabel: {
    fontSize: vw(14),
    color: colors.text_182230,
  },
  rightIconWrapper: {
    marginLeft: vw(12),
  },
  spacer: {
    height: 0,
    borderWidth: 0.5,
    borderColor: "#00515133",
    width: "87%",
  },
  photoUrlStyle: { height: "100%", width: "100%" },
});
