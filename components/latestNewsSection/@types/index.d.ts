import { ViewStyle } from "react-native";

interface LatestNewsSectionProps {
  throughWhichScreen?: string;
  mainSectionContainer?: ViewStyle;
  shareOption?: (item: any) => void;
}
