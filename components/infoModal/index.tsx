import styles from "./styles";
import { Icons } from "../../assets";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";

export const InfoModal = (props: {
  headline: string;
  description: string;
  onCloseButtonPress: () => void;
}) => {
  return (
    <ContentWrapper customStyle={styles.container}>
      <ContentWrapper row center between>
        <TextWrapper h18 semibold title={props?.headline} />
        <CustomButton
          icon={Icons.crossIcon}
          buttonDisabled={false}
          onButtonPress={props?.onCloseButtonPress}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        />
      </ContentWrapper>
      <ContentWrapper self customStyle={styles.spacer} />
      <TextWrapper
        h12
        regular
        title={"Description"}
        style={styles.descHeading}
      />
      <TextWrapper
        h14
        regular
        title={props?.description}
        style={styles.description}
      />
    </ContentWrapper>
  );
};
