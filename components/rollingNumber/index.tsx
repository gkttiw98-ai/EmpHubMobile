import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { styles, DIGIT_HEIGHT, DIGIT_WIDTH } from "./style";
import { CHARS, CHARS_WITH_PLUS } from "../../utils/localData";
import { RollingCharProps, RollingNumberProps } from "./@types";

const RollingChar = ({ targetChar, chars = CHARS }: RollingCharProps) => {
  const idx = chars.indexOf(targetChar ?? "");
  const ty = useSharedValue(0);

  useEffect(() => {
    ty.value = withTiming(idx >= 0 ? -idx * DIGIT_HEIGHT : 0, {
      duration: 400,
    });
  }, [targetChar, chars]);

  const anim = useAnimatedStyle(() => ({
    transform: [{ translateY: ty.value }],
  }));

  const renderItem = (c: string, i: number) => (
    <ContentWrapper key={i} customStyle={styles.digit}>
      <TextWrapper bold title={c} h18 style={styles.count} />
    </ContentWrapper>
  );

  return (
    <ContentWrapper customStyle={styles.wrap}>
      <Animated.View style={anim}>
        {chars.split("").map(renderItem)}
      </Animated.View>
    </ContentWrapper>
  );
};

const renderItem = (d: string, i: number) => (
  <RollingChar key={i} targetChar={d} />
);

export const RollingNumber = ({
  value,
  width,
  digitsCount = 2,
}: RollingNumberProps) => {
  if ((value ?? 0) > 10) {
    return (
      <ContentWrapper customStyle={[styles.row, width ? { width } : undefined]}>
        <RollingChar targetChar="1" />
        <RollingChar targetChar="0" />
        <RollingChar targetChar="+" chars={CHARS_WITH_PLUS} />
      </ContentWrapper>
    );
  }

  const digits = String(value ?? 0)
    .padStart(digitsCount ?? 2, "0")
    .split("");

  return (
    <ContentWrapper
      customStyle={[
        styles.row,
        width ? { width } : { width: digits.length * DIGIT_WIDTH },
      ]}
    >
      {digits?.map(renderItem)}
    </ContentWrapper>
  );
};
