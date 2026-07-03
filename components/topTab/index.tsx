import React from "react";
import styles from "./styles";
import { MapList } from "../mapList";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";

export const TopTab = (props: TopTabProps) => {
  const [tabs, setTabs] = React.useState(props?.tabs ?? []);

  React.useEffect(() => {
    setTabs(props?.tabs);
  }, [props?.tabs]);

  const switchTabs = (_: TabItems, index: number) => {
    props?.getCurrentTab?.(index);
    setTabs((prev: any) => {
      return prev?.map((ele: any, idx: number) => ({
        ...ele,
        active: idx == index,
      }));
    });
  };

  const renderItem = ({ item, index }: { item: TabItems; index: number }) => {
    return (
      <ContentWrapper
        isDisabled={false}
        customStyle={styles.containerStyle}
        onPress={() => switchTabs(item, index)}
      >
        <ContentWrapper>
          <TextWrapper
            h14
            title={item?.title}
            semibold={item?.active}
            regular={!item?.active}
            style={{
              ...styles.titleStyle,
              color: item?.active ? colors.green_005151 : colors.black_424242,
            }}
          />
          <ContentWrapper
            customStyle={{
              ...styles.indicatorStyle,
              backgroundColor: item?.active
                ? colors.green_005151
                : "transparent",
            }}
          />
        </ContentWrapper>
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper>
      <MapList horizontal data={tabs} renderItem={renderItem} />
    </ContentWrapper>
  );
};
