import React from "react";
import { TouchableOpacity } from "react-native";
import ContentWrapper from "../contentWrapper";
import { TextWrapper } from "../textWrapper";
import styles from "./styles";
import { CommonHeaderProps } from "./@types";
import { useNavigation } from "@react-navigation/native";
import { Icons } from "../../assets";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CommonHeader = ({
  title = "",
  containerStyle,
  showBackButton = false,
  onBackPress,
  rightIcons = [],
  titleStyle,
  leftIcon,
}: CommonHeaderProps) => {
  const navigation = useNavigation();
  const {top, bottom} = useSafeAreaInsets();

  const handleBack = () => {
    if (onBackPress) return onBackPress();
    navigation.goBack();
  };

  return (
    <ContentWrapper
      row
      between
      center
      customStyle={[styles.container, containerStyle, {marginTop: top}]}
    >
      <ContentWrapper row center customStyle={{ flex: 1 }}>
        {showBackButton ? (
          <TouchableOpacity onPress={onBackPress}>
            {/* <Icons.BackArrow width={24} height={24} /> */}
          </TouchableOpacity>
        ) : leftIcon ? (
          <TouchableOpacity
            onPress={leftIcon.onPress}
            style={{ marginRight: 10 }}
          >
            {leftIcon.icon}
          </TouchableOpacity>
        ) : (
          <ContentWrapper customStyle={{ width: 24 }} />
        )}

        {/* <TextWrapper
          h22
          semibold
          title={title}
          style={[
            styles.title,
            titleStyle,
          ]}
        /> */}
        <Icons.UKGIcon />
      </ContentWrapper>

      {/* RIGHT ICONS */}
      <ContentWrapper row center customStyle={{ gap: 12 }}>
        {rightIcons.length > 0 ? (
          rightIcons.map((iconObj, index) => (
            <TouchableOpacity key={index} onPress={iconObj?.onPress}>
              {iconObj?.icon}
            </TouchableOpacity>
          ))
        ) : (
          <ContentWrapper customStyle={{ width: 22 }} />
        )}
      </ContentWrapper>
    </ContentWrapper>
  );
};

export default CommonHeader;
