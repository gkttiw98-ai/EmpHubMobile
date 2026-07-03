import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    width: "100%",
    height: 45,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E1E2E2",
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#000",
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D8FF35",
    paddingHorizontal: 10,
    height: 36,
    borderRadius: 6,
    marginLeft: 8,
  },
  
  dropdownText: {
    fontSize: 14,
    fontWeight: "500",
    marginRight: 6,
    color: "#000",
  },
  
  dropdownList: {
    position: "absolute",
    right: 0,
    top: 48,
    backgroundColor: "#FFF",
    borderRadius: 6,
    width: 160,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    zIndex: 99,
  },
  
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  
  dropdownItemText: {
    fontSize: 14,
    color: "#000",
  },
});
