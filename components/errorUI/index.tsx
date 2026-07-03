import styles from "./styles";
import { ErrorIUprops } from "./@types";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";

export const ErrorUI = (props: ErrorIUprops) => {
  return (
    <ContentWrapper
      self
      center
      defaultShadow
      justifyCenter
      customStyle={[styles.mainContainer, props.mainContainerStyle]}
    >
      <ContentWrapper center customStyle={props.innerContainer}>
        {props?.needIconOnly && props?.icon}
        {props?.needDscOnly && (
          <TextWrapper
            h14
            align
            regular
            title={props?.dsc}
            style={[styles.dscStyle, props?.descStyle]}
          />
        )}
        {props?.btnTitle && (
          <CustomButton
            buttonDisabled={false}
            title={props?.btnTitle}
            onButtonPress={props?.onButtonPress}
            containerStyle={[styles.btnContainer, props.buttonContainerStyle]}
            customTextStyle={[styles.btnTitleStyle, props.buttonTitleStyle]}
          />
        )}
      </ContentWrapper>
    </ContentWrapper>
  );
};
