import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import colors from "../../constant/colors";
import { LatestNewsProps } from "./@types";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { vh, vw } from "../../constant/dimensions";
import { buildImageProxyUrl } from "../../utils/imageUrl";
import { ActivityIndicator, Image, StyleSheet } from "react-native";
import { useRemoteImageLoad } from "../../hooks/useRemoteImageLoad";

export const LatestNews = (props: LatestNewsProps) => {
  const proxyUrl = buildImageProxyUrl(props?.item?.imageProxyUrl);
  const { displayUri, loading, failed, onImageLoad, onImageError } =
    useRemoteImageLoad(props?.item?.imageUrl, proxyUrl);

  console.log("display urls", displayUri);

  return (
    <ContentWrapper
      isDisabled={false}
      onPress={props?.onNewsPress}
      customStyle={[styles.mainContainer, props?.boxStyle]}
    >
      <ContentWrapper between customStyle={styles.innerContainerStyle}>
        {failed ? (
          <ContentWrapper
            center
            justifyCenter
            customStyle={styles.imageContainerStyle}
          >
            <Icons.EmptyNewsIcon height={vh(110)} width={vw(120)} />
          </ContentWrapper>
        ) : (
          <ContentWrapper customStyle={styles.imageContainerStyle}>
            <Image
              key={displayUri}
              resizeMode="cover"
              style={StyleSheet.absoluteFill}
              source={{ uri: displayUri }}
              onLoad={onImageLoad}
              onLoadEnd={onImageLoad}
              onError={onImageError}
            />
            {loading && (
              <ActivityIndicator size="large" style={StyleSheet.absoluteFill} />
            )}
          </ContentWrapper>
        )}
        <ContentWrapper isDisabled={false} onPress={props?.bottomSectionPress}>
          <TextWrapper
            h14
            regular
            numberOfLines={2}
            title={props?.item?.title}
            style={{ width: "90%", color: colors.black_212121 }}
          />
          <ContentWrapper
            row
            center
            between
            customStyle={styles.containerStyle}
          >
            <TextWrapper
              h12
              regular
              numberOfLines={2}
              title={props?.item?.name}
              style={{ width: "70%", color: colors.black_424242 }}
            />
            <ContentWrapper
              center
              between
              customStyle={styles.rightLowerStyle}
            >
              <Icons.BlackShare
                onPress={props?.shareOption}
                style={{ alignSelf: "flex-end" }}
              />
            </ContentWrapper>
          </ContentWrapper>
        </ContentWrapper>
      </ContentWrapper>
    </ContentWrapper>
  );
};
