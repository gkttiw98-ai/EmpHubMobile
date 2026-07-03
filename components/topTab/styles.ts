import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.skin_F5E6DC,
  },
  topTabContainerStyle: {
    borderBottomWidth: 1,
    borderColor: "#D9D9D9",
    paddingHorizontal: vw(26),
  },
  indicatorStyle: {
    marginTop: vh(18),
    height: vh(2),
    borderRadius: 10,
  },
  titleStyle: {},
  containerStyle: { marginRight: vw(28) },
});
