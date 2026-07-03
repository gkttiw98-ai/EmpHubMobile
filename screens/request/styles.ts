import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  containerStyle: { borderColor: "transparent" },
  topTabContainerStyle: {
    marginTop: vh(7),
    borderBottomWidth: 1,
    borderColor: "#D9D9D9",
    paddingHorizontal: vw(22),
  },
  spacer: {
    width: "93%",
    borderBottomWidth: 1,
    marginVertical: vh(16),
    borderColor: "#0000001A",
  },
  capsuleStyle: {
    borderRadius: vw(6),
    paddingVertical: vh(6),
    paddingHorizontal: vw(10),
    backgroundColor: colors.skin_F5E6DC,
  },
});
