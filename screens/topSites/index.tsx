import styles from "./styles";
import { Icons } from "../../assets";
import { useTopSites } from "./container";
import { Accordion } from "../../components/accordion";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { CustomHeader } from "../../components/customHeader";
import { ActivityIndicator, ScrollView, StyleSheet } from "react-native";

export const TopSites = () => {
  const { list, loader, onBackPress, navigateToLinks, navigatingToSearches } =
    useTopSites();

  const siteRender = (item: ListTypes) => {
    return item?.sites?.map((ele: SitesTypes, index: number) => (
      <ContentWrapper
        row
        center
        between
        isDisabled={false}
        onPress={() => {
          navigateToLinks({
            hubname: ele?.sitename,
            hublink: ele?.sitelink,
          });
        }}
        customStyle={[
          styles.siteRenderStyle,
          index == item?.sites?.length - 1 && { borderBottomWidth: 0 },
        ]}
      >
        <TextWrapper
          h14
          regular
          title={ele?.sitename ?? "-"}
          style={styles.siteNameStyle}
        />
        <Icons.rightArrow />
      </ContentWrapper>
    ));
  };

  const renderItem = (
    item: { hubname: string; hublink: string; sites: any },
    index: number,
  ) => {
    return (
      <Accordion
        key={index}
        title={item?.hubname ?? "N/A"}
        decideOnPress={item?.sites?.length}
        navigateToLinks={() => navigateToLinks(item)}
      >
        {item?.sites?.length && (
          <ContentWrapper customStyle={styles.siteStyle}>
            {siteRender(item)}
          </ContentWrapper>
        )}
      </Accordion>
    );
  };

  const accordionList = () => {
    return (
      <ScrollView
        style={styles.styleScrollViewStyle}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      >
        {list?.map(renderItem)}
      </ScrollView>
    );
  };

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.mainContainer}
    >
      <CustomHeader
        needBackIcon
        needSearchIcon
        screenName="Top sites"
        onLeftIconPress={onBackPress}
        navigatingTo={navigatingToSearches}
      />
      {loader ? (
        <ActivityIndicator size={"small"} style={StyleSheet.absoluteFill} />
      ) : (
        accordionList()
      )}
    </ContentWrapper>
  );
};
