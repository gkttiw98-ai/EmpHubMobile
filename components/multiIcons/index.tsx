import ContentWrapper from "../contentWrapper";
import { TextWrapper } from "../textWrapper";

const MultipleIconsRendering = (props) => {
  // console.log("props inside the multiicon", props?.details);

  let detailsArr = props?.renderIconArr?.map(
    (item: any | unknown, index: number) => {
      if (index == 0) {
        return { ...item, count: props?.details?.likeCount ?? 0 };
      } else if (index == 1) {
        return { ...item, count: props?.details?.commentCount ?? 0 };
      }
      return { ...item };
    }
  );

  const renderIcon = (item: any, index: number) => {
    return (
      <ContentWrapper key={index} isDisabled={false} onPress={item?.onPress}>
        <ContentWrapper row center between customStyle={{}}>
          <item.icon />
          {index < 2 && item?.count !== 0 && (
            <TextWrapper title={item?.count} style={{ marginLeft: 5 }} />
          )}
        </ContentWrapper>
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper
      row
      between
      // alignSelfStart
      customStyle={props.containerStyle}
    >
      {detailsArr?.map(renderIcon)}
    </ContentWrapper>
  );
};
export default MultipleIconsRendering;
