import { Text, TextProps } from "react-native";
import FONTS from "../../utils/fonts";

type TextComponentProps = TextProps & TextWrapperProps;

/**
 *
 * @param props
 * @returns
 */
export const TextWrapper: React.FC<TextComponentProps> = (props: TextWrapperProps) => {
  const {
    h1,
    h2,
    h20,
    h18,
    h16,
    h13,
    h14,
    h12,
    h8,
    h9,
    h24,
    h36,
    h22,
    bold,
    italic,
    title,
    style,
    black,
    align,
    ...rest
  } = props;

  const handler = [
    h1 && { fontSize: 40 },
    h36 && { fontSize: 36 },
    h20 && { fontSize: 20 },
    h22 && { fontSize: 22 },
    h2 && { fontSize: 30 },
    h24 && { fontSize: 24 },
    h18 && { fontSize: 18 },
    h16 && { fontSize: 16 },
    h13 && { fontSize: 13 },
    h14 && { fontSize: 14 },
    h12 && { fontSize: 12 },
    h8 && { fontSize: 10 },
    h9 && { fontSize: 9 },
    bold && { fontFamily: 'FONTS' },
    italic && { fontStyle: 'italic' },
    black && { color: 'black' },
    align && { textAlign: 'center' },
    props?.alignSelfStart && {alignSelf: "flex-start"},
    props?.bold && { fontFamily: FONTS.bold },
    props?.semibold && { fontFamily: FONTS.semibold },
    props?.medium && { fontFamily: FONTS.medium },
    props?.regular && { fontFamily: FONTS.regular },
    props?.light && { fontFamily: FONTS.light },
    style,
  ];

  return (
    <Text
      suppressHighlighting={true}
      allowFontScaling={false}
      style={[handler]}
      {...rest}>
      {title}
    </Text>
  );
};
