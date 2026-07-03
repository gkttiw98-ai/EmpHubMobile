import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");
export const NUM_COLUMNS = 3;
export const SHIMMER_TILES = 9;

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: colors.skin_F5E6DC,
  },
  container: {
    flex: 1,
    // backgroundColor: colors.skin_F5E6DC,
  },
  
  scrollContent: {
    flexGrow: 1,
    paddingBottom: vh(80),
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: vh(16),
  },
  backButton: {
    paddingVertical: vh(4),
    paddingRight: vw(12),
  },
  title: {
    fontFamily: "DM Sans",
    fontSize: vw(18),
    fontWeight: "600",
    color: colors.text_182230,
    width: vw(150),
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingTop: vh(20),
  },
  scroll: {
    flex: 1,
    paddingHorizontal: vw(20),
  },
  tile: {
    width: (width - vw(40)) / 3, // 3 equal columns
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-start",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border_0051511A,
    padding: vw(23),
  },
  tileFirstRow: {
    paddingTop: vw(0),
  },
  tileLastRow: {
    borderBottomWidth: 0,
    paddingBottom: vh(15)
  },
  tileIconContainer: {
    paddingBottom: vh(8),
    
  },
  tileLastColumn: {
    borderRightWidth: 0,
  },
  tileIconCircle: {
    width: vw(40),
    height: vw(40),
    borderRadius: vw(12),
    // backgroundColor: colors.skin_F5E6DC,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: vh(4),
    overflow: "hidden",
  },
  starWrapper: {
    position: "absolute",
    top: vh(22),
    right: vw(8),
    zIndex: 1,
  },
  starWrapperFirstRow: {
    top: vh(0)
  },
  tileIcon: {
    width: "100%",
    height: "100%",
    
  },
  tileLabel: {
    color: colors.black_212121,
    paddingTop: vh(5),
    width: vw(100),
  },
});
