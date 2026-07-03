import React from "react";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";
import styles from "./style";
import { vh, vw } from "../../constant/dimensions";

type ShimmerLoaderProps = {
  width: number;
  height: number;
  borderRadius?: number;
  style?: any;
};

const ShimmerLoader: React.FC<ShimmerLoaderProps> = ({
  width=vw(0),
  height=vh(0),
  borderRadius = 0,
  style,
}) => {
  return (
    <ShimmerPlaceHolder
      LinearGradient={LinearGradient}
      shimmerColors={["#DBBFAD", "#F2DACC", "#DBBFAD"]}
      style={[styles.shimmer, { width, height, borderRadius }, style]}
    />
  );
};

export default ShimmerLoader;

