import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    // backgroundColor: colors.skin_F5E6DC,
  },
  siteRenderStyle: {
    borderBottomWidth: 1,
    paddingVertical: vh(16),
    paddingHorizontal: vw(12),
    borderColor: colors.black_0000001A,
    // backgroundColor: colors.skin_FCF4EE,
  },
  siteNameStyle: {
    color: colors.black_212121,
  },
  siteStyle: {
    borderRadius: 8,
    overflow: "hidden",
    marginTop: vh(15),
    // backgroundColor: colors.green_DBEFED,
  },
  styleScrollViewStyle: {
    paddingHorizontal: vw(20),
  },
  contentContainerStyle: {
    paddingBottom: vh(50),
  },
});
