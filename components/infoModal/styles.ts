import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";

export default StyleSheet.create({
  container: {
    marginTop: vh(30),
    paddingBottom: vh(80),
    paddingHorizontal: vw(20),
    backgroundColor: colors.white_FFFFFF,
  },
  spacer: {
    width: "100%",
    borderBottomWidth: 1,
    marginVertical: vh(16),
    borderColor: "#0000001A",
  },
  descHeading: { color: colors.grey_757575 },
  description: { color: colors.black_212121, marginTop: vh(6) },
});
