import { StyleSheet } from "react-native";
import { vw, vh } from "../../constant/dimensions";
import colors from "../../constant/colors";
import { Platform } from "react-native";
import FONTS from "../../utils/fonts";
export const styles = StyleSheet.create({
    tabBarBg: {
        backgroundColor: "transparent",
      },
      taviWrapper: {
        width: vw(16),
        height: vw(16),
        borderRadius: vw(50),
        backgroundColor: colors.green_13352C,
        alignItems: "center",
        justifyContent: "center",
        marginTop:-vh(36),
        padding: vw(25),
      },
      tabBarLabel: {
        fontFamily: FONTS.bold,
        fontSize: vw(10),
        marginTop: vh(5.2),
        color: colors.green_13352C,
      },
      tabBarStyle: {
        position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "transparent",
          borderTopWidth: 0, 
          height:vh(91),
          paddingBottom: Platform.OS === "ios" ? vh(2) : vh(1.2),
          paddingTop: vh(0.5),
          overflow: "visible",
          
          elevation: 0,
      },
      tabBarTopShadowGradient: {
        position: "absolute",
        top: -vh(6),
        left: 0,
        right: 0,
        height: vh(6),
      },
      tabBarContainer: {
        marginTop: vh(4)
      }
});