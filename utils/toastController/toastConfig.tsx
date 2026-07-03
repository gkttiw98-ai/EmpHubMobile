import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import { Image } from "react-native";
import { vh, vw } from "../../constant/dimensions";
import { Icons } from "../../assets";
import { TextWrapper } from "../../components/textWrapper";
import colors from "../../constant/colors";

export const toastConfig = {
  success: ({ text1 }: any) => (
    <View style={[styles.successContainer, styles.container]}>
      <Icons.WhiteRoundCheckIcon />
      <TextWrapper h14 regular title={text1} style={styles.text} />
    </View>
  ),

  error: ({ text1 }: any) => (
    <View style={[styles.errorContainer, styles.container]}>
      <Icons.SomethingWentWrongIcon />
      <TextWrapper h14 regular title={text1} style={styles.text} />
    </View>
  ),
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: vh(14),
    paddingHorizontal: vw(16),
    borderRadius: 6,
    marginHorizontal: vw(16),
    marginBottom: vh(100),
  },
  successContainer: {
    backgroundColor: colors.green_005151,
  },
  errorContainer:{ 
    backgroundColor: '#B23224',
  },
  text: {
    marginLeft: vw(10),
    color: "#FFFFFF",
    flex: 1,
  },
});
