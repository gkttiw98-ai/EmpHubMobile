import React from "react";
import styles from "./styles";
import Config from "react-native-config";
import { LatestNews } from "../latestNews";
import { FrameSlider } from "../frameSlider";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { endpoints } from "../../api/endpoints";
import { vh, vw } from "../../constant/dimensions";
import { deleteApiCall, getApiCall, postApiCall } from "../../api/authRequest";
import { Animated, Platform } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { logEvent } from "../../utils/firebase";
import Toast from "react-native-toast-message";
import { ErrorUI } from "../errorUI";
import { Icons } from "../../assets";
interface SaveNewsPayload {
  newsId: string;
  webUrl: string;
  title: string;
  category: string;
  authorName: string;
  publishedAt: string;
  thumbnailUrl: string;
  imageProxyUrl: string;
  likesCount: number;
  commentsCount: number;
}

/**
 *
 * @param props FeaturedNewsProps
 * @returns
 */
export const FeaturedNewsSection = (props: FeaturedNewsProps) => {
    const isFocused = useIsFocused();
  const navigation = useNavigation<any>();
  const [data, setData] = React.useState<any[]>([]);

  const prepareNewsItem = (item: any) => ({
    imageUrl: item?.thumbnailWebUrl,
    imageProxyUrl: item?.imageProxyUrl ?? "",
    date: item?.publishedAt ?? "-",
    title: item?.title ?? "-",
    name: item?.authorName ?? "-",
    likeCount: item?.likesCount ?? "0",
    commentCount: item?.commentsCount ?? "0",
    tag: item?.site?.name ?? "-",
    webUrl: item?.webUrl,
  });

  const onNewsPress = async (item: any) => {
    if (item?.embedUrl) {
      await logEvent("news_video_play", {
        news_title: item.title,
      });
    }
    navigation?.navigate("WebView", {
      info: {
        title: "Featured news",
        webViewUrl: item?.embedUrl ?? item?.webUrl,
      },
    });
  };
 const saveNews = async (sNews: any) => {
    const payload: SaveNewsPayload = {
      title: sNews.title,
      webUrl: sNews.webUrl,
      publishedAt: sNews.publishedAt,
      newsId: sNews.newsId || sNews.id,
      category: sNews.site?.name || "",
      likesCount: sNews.likesCount ?? 0,
      authorName: sNews.authorName || "",
      commentsCount: sNews.commentsCount ?? 0,
      imageProxyUrl: sNews.imageProxyUrl || "",
      thumbnailUrl: sNews.thumbnailWebUrl || sNews.imageUrl || "",
    };

    postApiCall(endpoints.savedNews, payload)
      .then(
        (response) => {
          console.log("response in the postApiCall savedNews", response);
          Toast.show({
            type: "success",
            position: "bottom",
            text2: "View saved news",
            text1: "News saved successfully!",
            onPress: () => { navigation.navigate("SavedNewsScreen");}
            
          });
          
            getFeaturedNews();
        
        },
        (error) => {
          console.log("error in the postApiCall savedNews", error);
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Something went wrong!",
          });
        },
      )
      .finally(() => {});
  };

  const removeSavedNews = async (newsId: string) => {
    console.log("newsId while removing saved news", newsId);
    deleteApiCall(`${endpoints.savedNewsDelete}/${newsId}`)
      .then((response) => {
        console.log("response while removing saved news", response);
        setTimeout(() => {
          Toast.show({
            type: "success",
            text1: "Removed successfully from Saved News.",
            position: "bottom",
          });
        }, 500);
        
          getFeaturedNews();
    
      })
      .catch((error) => {
        console.log("error while removing saved news", error);
        setTimeout(() => {
          Toast.show({
            type: "error",
            text1: "Could not remove from Saved News. Try again",
            position: "bottom",
          });
        }, 500);
      })
      .finally(() => {});
  };
  const onBottomSectionPress = async (item: any) => {
    await logEvent("featured_news_click", {
      news_title: item.title,
    });
    navigation?.navigate("WebView", {
      info: {
        title: "Featured news",
        webViewUrl: item?.webUrl,
      },
    });
  };

  const getFeaturedNews = () => {
    getApiCall(endpoints.featuredNews)
      .then((response) => {
        setData(response?.data ?? []);
         console.log(" featuredNews", response?.data);
      })
      .catch((error) => {
        console.log("error in the featuredNews", error);
      });
  };

 React.useEffect(() => {
  if (isFocused) {
    getFeaturedNews();
  }
}, [isFocused]);

  const getItemAnimatedStyle = React.useCallback(
    (index: number, scrollX: Animated.Value, itemWidth: number) => {
      const inputRange = [
        (index - 1) * itemWidth,
        index * itemWidth,
        (index + 1) * itemWidth,
      ];

      return {
        transform: [
          {
            scale: scrollX.interpolate({
              inputRange,
              outputRange: [0.8, 1, 0.8],
              extrapolate: "clamp",
            }),
          },
        ],
      };
    },
    [],
  );

  const flatListHeight = {
    height: vh(Platform.OS === "ios" ? 310 : 332),
  };
  const toggleBookmark = async (item: any) => {
    const isCurrentlySaved = item?.isSaved;
    const newsId = item?.newsId;

    console.log("iteminside saved news toggle", item);

    const updatedData = data?.map((newsItem: any) => {
      const currentId = newsItem?.newsId || newsItem?.id;
      if (currentId === newsId) {
        return { ...newsItem, isSaved: !isCurrentlySaved };
      }
      return newsItem;
    });

    console.log("updatedData after toggling", updatedData);
    setData(updatedData);

    try {
     
        if (isCurrentlySaved) {
          removeSavedNews(newsId);
        } else {
          saveNews(item);
        }
     
    } catch (error) {
      console.log("Bookmark error:", error);
      Toast.show({
        type: "error",
        text1: "Something went wrong.",
        position: "bottom",
      });
    }
  };

  const featuredRenderItem = ({ item, index }: Items) => {
    const FeaturedNews = LatestNews;
    const PADDING = vw(22);

    return (
      <FeaturedNews
        key={item?.id ?? item?.webUrl ?? `featured-news-${index}`}
        needTag={false}
        item={prepareNewsItem(item)}
        bottomSectionPress={() => onBottomSectionPress(item)}
        shareOption={async () => {
          await logEvent("news_share_open", {
            news_title: item?.title,
          });
          return props?.shareOption?.({
            title: item?.title,
            webUrl: item?.webUrl,
          });
        }}
           isSaved={item?.isSaved}
        onNewsPress={() => onNewsPress(item)}
          onBookmarkPress={() => toggleBookmark(item)}
        boxStyle={{
          ...styles.boxContainerStyle,
          marginLeft: vw(index == 0 ? 2 : 1),
          marginRight: data?.length - 1 !== index ? PADDING : 0,
        }}
      />
    );
  };

  return (
    <React.Fragment>
      {data?.length > 0 ? (
        <React.Fragment>
          <ContentWrapper customStyle={styles.headerContainer}>
            <ContentWrapper customStyle={styles.header}>
              <TextWrapper h16 semibold title="Featured" style={styles.title} />
            </ContentWrapper>
          </ContentWrapper>
          <FrameSlider
            data={data}
            flatlistStyle={flatListHeight}
            renderItem={featuredRenderItem}
            getItemAnimatedStyle={getItemAnimatedStyle}
            mainContainerStyle={styles.mainContainerStyle}
            needSlidingAnimation={props?.needSlidingAnimation}
            onSlideDirection={async (dir) => {
              await logEvent("featured_news_swipe", {
                direction: dir,
              });
            }}
          />
        </React.Fragment>
      ) : (
        <React.Fragment>
          <ContentWrapper customStyle={styles.headerContainer}>
            <ContentWrapper customStyle={styles.header}>
              <TextWrapper h16 semibold title="Featured" style={styles.title} />
            </ContentWrapper>
          </ContentWrapper>
          <ErrorUI
            needDscOnly
            needIconOnly
            icon={<Icons.EmptyNewsIcon />}
            mainContainerStyle={styles.errorUIstyle}
            dsc={`No news to share right now \n Check back soon.`}
          />
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
