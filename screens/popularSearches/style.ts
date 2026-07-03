import { StyleSheet } from "react-native";
import colors from "../../constant/colors";
import { vh, vw } from "../../constant/dimensions";
import FONTS from "../../utils/fonts";

const FONT_DM = "DM Sans";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: colors.skin_F5E6DC,
  },
  container: {
    paddingHorizontal: vw(16),
    paddingTop: vh(12),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: vh(62),
    marginLeft:vw(-13),
    gap:vw(3)
  },
  backButton: {
    width: vw(36),
    height: vw(36),
    marginLeft: vw(3),
    marginRight: vw(5),
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  searchWrapper: {
    flex: 1,
    flexDirection: "row",
    position: "relative",
    padding: vw(8),
    borderRadius: vw(4),
    backgroundColor: colors.white_FFFFFF,
  },
  searchWrapperContent: {
    flex: 1,
    overflow: "hidden",
  }, 
  dropdownText: {
    color: colors.white_FFFFFF,
    lineHeight: vh(16),
    marginRight: vw(8)
  },
  searchInputContainer: {
    flex: 1,
    minWidth: 0,
    position: "relative",
    justifyContent: "center",
  
  },
  
  searchPlaceholderText: {
    color: "#8A8A8A",
    fontFamily: FONT_DM,
    fontSize: vw(14),
    lineHeight: vh(20),
  },
  searchPlaceholderTextActive: {
    opacity: 0.85,
  },
  searchIcon: {
    // marginHorizontal: vw(0),
  },
  dropdownList: {
    position: "absolute",
    top: vh(51),
    left: vw(4),
    zIndex: 10,
    width: vw(160),
    paddingVertical: vh(4),
    paddingHorizontal: vw(4),
    borderRadius: vw(6),
    backgroundColor: colors.white_FFFFFF,
    shadowColor: colors.black_212121,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  dropdownItem: {
    paddingVertical: vh(6),
    paddingHorizontal: vw(10),
  },
  dropdownItemText: {
    width: vw(140),
    padding: vw(4),
  },
  shimmerChip: {
    marginRight: vw(15),
  },
  popularSearchesContainer: {
    zIndex: -1,
  },
  sectionTitle: {
    marginTop: vh(16),
    marginBottom: vh(12),
    color: colors.black_424242,
    lineHeight: vh(23),
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: vh(5),
    rowGap: vh(14),
    columnGap: vw(5),
  },
  chip: {
    marginRight: vw(10),
    paddingVertical: vh(8),
    paddingHorizontal: vw(12),
    borderRadius: vw(4),
    backgroundColor: colors.white_FFFFFF,
  },
  
  chipText: {
    color: colors.black_212121,
    lineHeight: vh(18),
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    // gap: vw(9),
    paddingVertical: vw(6),
    paddingHorizontal: vw(10),
    borderRadius: vw(4),
    backgroundColor: colors.green_005151,
    
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: vw(10),
    backgroundColor: colors.white_FFFFFF,
    justifyContent: "space-between",
    gap: vw(4),
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 0,
    paddingLeft: vw(7),
    paddingRight: vw(2),
    backgroundColor: "transparent",
    color: colors.black_212121,
    fontFamily: FONTS.regular,
    fontSize: vw(14),
    lineHeight: vh(20),
  },
  searchPlaceholderOverlayWrap: {
    position: "absolute",
    left: vw(7),
    right: vw(2),
    top: vw(0),
    bottom: vw(0),
    justifyContent: "center",
  },
  searchInputTextHidden: {
    color: "transparent",
  },
});
