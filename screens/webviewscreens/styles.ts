import { StyleSheet } from "react-native";
import colors from "../../constant/colors";

export default StyleSheet.create({
  headerContainerStyle: {
    backgroundColor: "transparent",
    borderBottomWidth: 1,
    borderColor: colors.skin_F5E6DC
  },
  mainContainer: {
    flex: 1,
  },
  webViewInnerContainer: {
    flex: 1,
    // paddingBottom: 30
  },
  webViewStyle: {
    flex: 1,
    // paddingBottom: 30
  },
  iconStyle: {
    top: "5%",
    zIndex: 1,
    left: "10%",
    position: "absolute",
  },
});
