import { StyleSheet } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import colors from "../../constant/colors";



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.skin_F5E6DC,
    paddingTop: vh(140),
  },
  icon: {
    marginBottom: vh(15),
  },
  title: {
    color: colors.green_13352C,
    textAlign: "center",
    
  },
  subtitle: {
    color: colors.black_424242,
    textAlign: "center",
    marginTop: vh(8),
    paddingHorizontal: vw(80),
    opacity: 0.9,
  },
});

export default styles;
