import { StyleSheet } from "react-native";
import constant from "../../constant";
import colors from "../../constant/colors";
import FONTS from "../../utils/fonts";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: constant.vw(22),
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: constant.vh(17),
  },
  card: {
    width: "48%",
    borderRadius: 6,
    paddingVertical: constant.vh(12),
    paddingHorizontal: constant.vw(12),
    backgroundColor: colors.white_FFFFFF,
  },
  iconAndCountWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: constant.vw(10),
    backgroundColor: colors.grey_F5F5F5,
  },
  icon: {
    width: constant.vw(0),
    height: constant.vh(0),
  },
  labelWrapper: {
    marginTop: constant.vh(15),
  },
  label: {
    width: constant.vw(140),
    fontSize: constant.vw(13),
    color: colors.black_212121,
  },
  count: {
    fontFamily: FONTS.bold,
    color: colors.text_182230,
    fontSize: constant.vw(20),
  },
});
