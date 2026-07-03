import { ComponentType } from "react";
import { ReactNode } from "react";
import { ImageStyle, Insets, TextStyle, ViewStyle } from "react-native";

export interface CustomButtonProps {
    icon?: ComponentType<any>;
    title?: string;
    titleNode?: ReactNode;
    loader?: boolean;
    loaderColor?: string;
    iconStyle?: ImageStyle | ImageStyle[];
    buttonDisabled?: boolean;
    onButtonPress?: () => void;
    containerStyle?: ViewStyle;
    customTextStyle?: TextStyle;
    iconContainerStyle?: ViewStyle;
    iconNtextContainerStyle?: ViewStyle;
    hitSlop?: Insets | number;
}