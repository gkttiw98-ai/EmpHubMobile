import React from "react";
import styles from "./styles";
import { MapListProps } from "./@types";
import { ScrollView } from "react-native";
import ContentWrapper from "../contentWrapper";

/**
 * @Description : Optimised version of map version...
 */
export const MapList = React.memo((props: MapListProps) => {
  /**
   *
   * @param item
   * @param index
   * @returns jsx for the files
   */
  const renderItem = (item: unknown | any, index: number) => {
    const details = { item: item, index: index };

    return (
      <ContentWrapper
        key={index}
        customStyle={[styles.renderContentStyle, props.renderContentStyle]}
      >
        {props?.renderItem?.(details)}
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper>
      {props?.data?.length > 0 ? (
        <ScrollView
          nestedScrollEnabled
          style={[styles.wrapperContainerStyle, props.containerStyle]}
        >
          <ContentWrapper
            row={props?.horizontal}
            customStyle={[
              styles.contentContainerStyle,
              props.contentContainerStyle,
            ]}
          >
            {(props?.data ?? [])?.map(renderItem)}
            {props?.position == "horizontal" && props?.listFooter?.()}
          </ContentWrapper>
          {props?.position == "vertical" && props?.listFooter?.()}
        </ScrollView>
      ) : (
        props?.listEmptyContent?.()
      )}
    </ContentWrapper>
  );
});
