import React from "react";
import {
  Text,
  View,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  StyleSheet,
} from "react-native";
import { AuthManager } from "../authManager";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

interface LoadingSpinnerProps {
  message?: string;
  style?: StyleProp<ViewStyle>;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message, style }) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator />
      {message && <Text style={styles.messageStyle}>{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  messageStyle: {
    marginLeft: 6,
    fontSize: 16,
    color: "rgb(143, 142, 151)",
  },
});

export default LoadingSpinner;
