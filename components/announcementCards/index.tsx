import styles from "./styles";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import { vw } from "../../constant/dimensions";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import { pastDate } from "../../utils/commonFunctions";

export const AnnouncementCards = (props: {
  item: any;
  index: number;
  dataLength?: number;
  handleNavigation: () => void;
}) => {
  return (
    <ContentWrapper
      customStyle={{
        ...styles.renderItemContainerStyle,
        overflow: "hidden",
        marginRight: props?.index === props?.dataLength ? 2 : vw(23),
      }}
    >
      <ContentWrapper customStyle={styles.announcementUpperStyle}>
        <TextWrapper
          h16
          semibold
          title={"Announcements"}
          style={{ color: colors.white_FFFFFF }}
        />
      </ContentWrapper>
      <ContentWrapper customStyle={styles.mainContainerStyle}>
        <TextWrapper
          h14
          bold
          title={props?.item?.title ?? "-"}
          style={{ color: colors.black_212121 }}
          {...(props?.item?.description?.length > 100
            ? { numberOfLines: 3 }
            : {})}
        />
        <TextWrapper
          h14
          regular
          style={styles.descriptionStyle}
          title={props?.item?.description ?? "-"}
          {...(props?.item?.description?.length > 255
            ? { numberOfLines: 3 }
            : {})}
        />
      </ContentWrapper>
      <ContentWrapper
        row
        between
        center
        customStyle={{ paddingHorizontal: vw(12) }}
      >
        <TextWrapper
          h12
          regular
          title={pastDate(props?.item?.created)}
          style={{ color: colors.grey_757575 }}
        />
        {props?.item?.link?.Url?.length && (
          <CustomButton
            title="Learn more"
            buttonDisabled={false}
            containerStyle={styles.lowercontainer}
            onButtonPress={props?.handleNavigation}
            customTextStyle={styles.learnMoreTextStyle}
          />
        )}
      </ContentWrapper>
    </ContentWrapper>
  );
};
