import styles from "./styles";
import { CategoryTagProps } from "./@types";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";

/**
 *
 * @param props
 * @returns
 */
export const CategoryTag = (props: CategoryTagProps) => {
  return (
    <ContentWrapper
      center
      justifyCenter
      alignSelfStart={!props?.restrictFlexStart}
      customStyle={[styles.container, props?.customTagStyle]}
    >
      <TextWrapper
        h13
        numberOfLines={2}
        title={props?.title}
        style={[styles.titleStyle, props.titleStyle]}
      />
    </ContentWrapper>
  );
};
