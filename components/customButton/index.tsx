import React from "react";
import styles from "./styles";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import { CustomButtonProps } from "./@types";
import ContentWrapper from "../contentWrapper";
import { ActivityIndicator, Animated, View } from "react-native";

/**
 *
 * @param props CustomButtonProps
 * @returns
 */
export const CustomButton = (props: CustomButtonProps) => {
  const iconSelector = () => {
    if (props?.icon && (props?.title?.length || props?.titleNode)) {
      return (
        <ContentWrapper
          row
          center
          justifyCenter
          customStyle={props?.iconNtextContainerStyle}
        >
          {props?.titleNode ? (
            props.titleNode
          ) : (
            <TextWrapper
              title={props?.title}
              style={[styles.defaultTextStyle, props?.customTextStyle]}
            />
          )}
          <props.icon style={props?.iconStyle} />
        </ContentWrapper>
      );
    } else if (!props?.icon && props?.title?.length) {
      return (
        <TextWrapper
          align
          numberOfLines={1}
          title={props?.title}
          style={[styles.defaultSingleTextStyle, props?.customTextStyle]}
        />
      );
    } else if (props?.icon && !props?.title?.length) {
      return (
        <Animated.View style={props?.iconContainerStyle}>
          <props.icon style={props?.iconStyle} />
        </Animated.View>
      );
    } else {
      return <></>;
    }
  };

  return (
    <ContentWrapper
      {...props}
      hitSlop={props?.hitSlop}
      onPress={props?.onButtonPress}
      isDisabled={props?.buttonDisabled}
      customStyle={props?.containerStyle}
    >
      {props?.loader ? (
        <ActivityIndicator
          size={"small"}
          animating={props?.loader}
          color={props?.loaderColor ?? colors.white_FFFFFF}
        />
      ) : (
        iconSelector()
      )}
    </ContentWrapper>
  );
};
