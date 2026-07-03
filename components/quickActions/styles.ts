import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vw, vh } from "../../constant/dimensions";

export const styles = StyleSheet.create({
  title: {
    // lineHeight: vh(16),
    color: colors.black_424242,
  },
  container: {
    marginTop: vh(28),
    paddingHorizontal: vw(22),
    // paddingVertical: vh(16),
    borderRadius: vw(10),
    
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  item: {
    width: "48%",
    marginBottom: vh(15),
    borderRadius: vw(6),
    paddingVertical: vh(14),
    paddingHorizontal: vw(12),
    borderColor: colors.grey_EFEFF1,
    backgroundColor: colors.white_FFFFFF,
  },
  vector: {
    marginLeft: 10,
  },
  itemText: {
    width: vw(120),
    color: colors.black_212121,
  },
  scrollViewContent: {
    marginTop: vh(14),
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  errorUIstyle: { width: "99%", height: vh(98), marginTop: vh(14) },
  dscStyle: { marginTop: 0, color:colors.black_212121 }
});
