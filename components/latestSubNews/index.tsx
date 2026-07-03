import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import { SvgUri } from "react-native-svg";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import { LatestSubNewsProps } from "./@types";
import ContentWrapper from "../contentWrapper";
import { vh, vw } from "../../constant/dimensions";
import { apFormat } from "../../utils/commonFunctions";
import { ActivityIndicator, Image, StyleSheet } from "react-native";
import { useRemoteImageLoad } from "../../hooks/useRemoteImageLoad";
import { buildImageProxyUrl } from "../../utils/imageUrl";

export const LatestSubNews = (props: LatestSubNewsProps) => {
  const { item } = props;
  const proxyUrl = buildImageProxyUrl(item?.imageProxyUrl);

  const { displayUri, loading, failed, isSvg, onImageLoad, onImageError } =
    useRemoteImageLoad(item?.imageUrl, proxyUrl, props);

  console.log("buildImageUrl", displayUri, props?.index);

  const onLikeActionPress = () => {
    props?.onLikePress?.();
    props?.onNewsPress?.();
  };

  const onCommentActionPress = () => {
    props?.onCommentsPress?.();
    props?.onNewsPress?.();
  };

  return (
    <ContentWrapper
      isDisabled={false}
      onPress={props?.onNewsPress}
      customStyle={[styles.mainContainer, props?.boxStyle]}
    >
      <ContentWrapper row center>
        <ContentWrapper>
          {failed ? (
            <ContentWrapper
              center
              justifyCenter
              customStyle={{
                ...styles.imageStyle,
                backgroundColor: colors.grey_e2ecec,
              }}
            >
              <Icons.EmptyNewsIcon height={vh(100)} width={vw(50)} />
            </ContentWrapper>
          ) : isSvg ? (
            <ContentWrapper customStyle={styles.imageStyle}>
              <SvgUri
                key={displayUri}
                uri={displayUri}
                onLoad={onImageLoad}
                onLoadEnd={onImageLoad}
                onError={onImageError}
                width={styles.imageStyle.width}
                height={styles.imageStyle.height}
              />
            </ContentWrapper>
          ) : (
            <Image
              key={displayUri}
              style={styles.imageStyle}
              source={{ uri: displayUri }}
              onLoad={onImageLoad}
              onLoadEnd={onImageLoad}
              onError={onImageError}
            />
          )}
          {loading && !failed && (
            <ActivityIndicator size="small" style={StyleSheet.absoluteFill} />
          )}
        </ContentWrapper>
        <ContentWrapper customStyle={styles.containerTagTitleStyle}>
          <TextWrapper
            h12
            medium
            numberOfLines={1}
            title={item?.tag}
            style={styles.tagStyle}
          />
          <TextWrapper
            h14
            regular
            numberOfLines={2}
            title={item?.title}
            style={styles.titleStyle}
          />
        </ContentWrapper>
      </ContentWrapper>
      <ContentWrapper
        row
        center
        between
        customStyle={styles.actionContainerStyle}
      >
        <TextWrapper
          h12
          regular
          numberOfLines={1}
          style={styles.dateStyle}
          title={`${apFormat(item?.date)} | ${item?.name}`}
        />
        <ContentWrapper
          row
          center
          between
          customStyle={styles.lowerContainerStyle}
        >
          <ContentWrapper
            row
            center
            isDisabled={false}
            // customStyle={{ width: 50 }}
            onPress={onLikeActionPress}
          >
            <Icons.BlackHeart />
            <TextWrapper
              h12
              regular
              title={item?.likesCount}
              style={styles.numberStyle}
            />
          </ContentWrapper>
          <ContentWrapper
            row
            center
            isDisabled={false}
            // customStyle={{ width: 50 }}
            onPress={onCommentActionPress}
          >
            <Icons.BlackComment />
            <TextWrapper
              h12
              regular
              title={item?.commentCount}
              style={styles.numberStyle}
            />
          </ContentWrapper>
          <ContentWrapper isDisabled={false} onPress={props?.onSharePress}>
            <Icons.BlackShare />
          </ContentWrapper>
          {/* <ContentWrapper isDisabled={false} onPress={props?.onBookmarkPress}>
            <Icons.BookmarkIcon
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              fill={props?.isSaved ? colors.green_005151 : colors.white_FFFFFF}
            />
          </ContentWrapper> */}
        </ContentWrapper>
      </ContentWrapper>
    </ContentWrapper>
  );
};
