import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";

export default StyleSheet.create({
  container: {
    // borderBottomWidth: 1,
    paddingVertical: vh(15),
    paddingHorizontal: vw(20),
    // borderColor: colors.skin_EBDCCD,
    backgroundColor: 'transparent',
  },
  innerContainer: {
    flex: 1,
    paddingLeft: vw(20),
  },
  avatarStyle: {
    width: vw(30),
    height: vw(30),
    overflow: 'hidden',
    borderRadius: "50%",
    backgroundColor: colors.border_0051511A,
  },
  screenName: { color: colors.black_212121 },
  avatarIconStyle: {height: '100%', width: '100%'}
});
