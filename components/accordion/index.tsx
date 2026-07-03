import styles from "./styles";
import { Icons } from "../../assets";
import React, { useState } from "react";
import { Animated } from "react-native";
import { CustomButton } from "../customButton";
import ContentWrapper from "../contentWrapper";

export const Accordion = ({
  title,
  children,
  decideOnPress,
  navigateToLinks,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const animating = React.useRef(new Animated.Value(0))?.current;

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  React.useEffect(() => {
    Animated.timing(animating, {
      toValue: isOpen ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  const rotate = animating.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <ContentWrapper customStyle={styles.mainContainer}>
      <ContentWrapper row center between>
        <CustomButton
          title={title}
          buttonDisabled={false}
          onButtonPress={navigateToLinks}
          customTextStyle={styles.textStyle}
          containerStyle={styles.buttonContainerStyle}
        />
        {decideOnPress && (
          <CustomButton
            icon={Icons.dropDown}
            onButtonPress={toggle}
            buttonDisabled={false}
            containerStyle={styles.iconStyle}
            iconContainerStyle={{ transform: [{ rotate }] }}
          />
        )}
      </ContentWrapper>
      {isOpen && (
        <ContentWrapper customStyle={styles.childrenStyle}>
          {children}
        </ContentWrapper>
      )}
    </ContentWrapper>
  );
};
