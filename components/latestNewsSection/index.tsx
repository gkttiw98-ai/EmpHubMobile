import React from "react";
import styles from "./styles";
import { ErrorUI } from "../errorUI";
import { Icons } from "../../assets";
import Config from "react-native-config";
import { Alert, FlatList, RefreshControl } from "react-native";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { LatestSubNews } from "../latestSubNews";
import { LatestNewsSectionProps } from "./@types";
import { deleteApiCall, getApiCall, postApiCall } from "../../api/authRequest";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { logEvent } from "../../utils/firebase";
import { Toast } from "react-native-toast-message/lib/src/Toast";
import { endpoints } from "../../api/endpoints";
import { vh } from "../../constant/dimensions";
import colors from "../../constant/colors";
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

export const LatestNewsSection = (props: LatestNewsSectionProps) => {
  const isFocused = useIsFocused();
  const navigation = useNavigation<any>();
  const [data, setData] = React.useState([]);
  const [refreshing, setRefreshing] = React.useState(false);

  const prepareNewsItem = (item: any) => {
    console.log("prepareNewsItemmmmmmmmmmm", item);
    return {
      title: item?.title ?? "-",
      tag: item?.site?.name ?? item?.category ?? "-",
      name: item?.authorName ?? "-",
      imageUrl: item?.imageUrl ?? item?.thumbnailUrl ?? "",
      webUrl: item?.webUrl ?? "",
      date: item?.firstPublishedDate ?? item?.publishedAt ?? "-",
      likesCount: item?.likesCount ?? "0",
      commentCount: item?.commentsCount ?? "0",
      imageProxyUrl: item?.imageProxyUrl ?? "",
    };
  };

  const news = () => {
    getApiCall("api/v1/news")
      .then(
        (response) => {
          console.log("response inside getNews", response?.data);
          setData(response?.data);
        },
        (error) => {
          console.log("error inside getNews", error);
        },
      )
      .finally(() => {});
  };

  React.useEffect(() => {
    if (props?.throughWhichScreen == "SavedNews") {
      fetchSavedNews();
    } else {
      news();
    }
  }, [isFocused, props?.throughWhichScreen]);

  const onRefresh = async () => {
    try {
      setRefreshing(true);

      if (props?.throughWhichScreen == "SavedNews") {
        fetchSavedNews();
      } else {
        news();
      }
    } catch (error) {
      console.log("Error while refreshing news", error);
    } finally {
      setRefreshing(false);
    }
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
            onPress: () => {
              navigation.navigate("SavedNewsScreen");
            },
          });
          if (props?.throughWhichScreen == "SavedNews") {
            fetchSavedNews();
          }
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
        if (props?.throughWhichScreen == "SavedNews") {
          fetchSavedNews();
        }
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

  const fetchSavedNews = () => {
    getApiCall(endpoints.allSavedNews)
      .then((response) => {
        console.log("response inside saveNews", response);
        setData(
          response?.data?.map((item: {}, index: number) => ({
            ...item,
            isSaved: true,
          })) || [],
        );
      })
      .catch((error) => {
        console.log("Error fetching news:", error);
      });
  };

  const toggleBookmark = async (item: any) => {
    const isCurrentlySaved = item?.isSaved;
    const newsId = item?.newsId;

    console.log("iteminside saved news toggle", item);

    const updatedData: any = data?.map((newsItem: any) => {
      const currentId = newsItem?.newsId || newsItem?.id;
      if (currentId === newsId) {
        return { ...newsItem, isSaved: !isCurrentlySaved };
      }
      return newsItem;
    });

    console.log("updatedData after toggling", updatedData);
    setData(updatedData);

    try {
      if (props?.throughWhichScreen == "SavedNews") {
        removeSavedNews(newsId);
      } else {
        if (isCurrentlySaved) {
          removeSavedNews(newsId);
        } else {
          saveNews(item);
        }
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

  const keyExtractor = (item: { id?: string; webUrl?: string }, index: number) =>
    item?.id ?? item?.webUrl ?? index.toString();

  const handleNavigateToWeb = async (item: any) => {
    console.log("item inside latestnewssection", item);
    await logEvent("latest_news_click", {
      news_title: item?.title,
    });
    navigation.navigate("WebView", {
      info: {
        title: "Latest news",
        webViewUrl: item?.embedUrl ?? item?.webUrl,
      },
    });
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    console.log("itme, index", item, index);
    return (
      <ContentWrapper
        isDisabled={false}
        customStyle={styles.mapContainerStyle}
        onPress={() => handleNavigateToWeb(item)}
      >
        {index > 0 && <ContentWrapper customStyle={styles.spacerStyle} />}
        <LatestSubNews
          key={item?.id ?? item?.webUrl ?? `latest-news-${index}`}
          index={index}
          onLikePress={async () => {
            await logEvent("news_like_click", {
              news_title: item?.title,
            });
          }}
          onCommentsPress={async () => {
            await logEvent("news_comment_click", {
              news_title: item?.title,
            });
          }}
          onSharePress={async () => {
            await logEvent("news_share_click", {
              news_title: item?.title,
            });
            return props?.shareOption?.({
              title: item?.title,
              webUrl: item?.webUrl,
            });
          }}
          isSaved={item?.isSaved}
          item={prepareNewsItem(item)}
          onBookmarkPress={() => toggleBookmark(item)}
          onNewsPress={() => handleNavigateToWeb(item)}
        />
      </ContentWrapper>
    );
  };

  const onViewAllPress = async () => {
    await logEvent("see_all_latest_news", {
      entry_point: props?.throughWhichScreen,
    });
    navigation.navigate("News");
  };

  const refinedData =
    props?.throughWhichScreen === "HOME"
      ? data
          ?.sort(
            (
              a: { publishedAt: string; firstPublishedDate: string },
              b: { publishedAt: string; firstPublishedDate: string },
            ) =>
              new Date(b?.firstPublishedDate ?? b?.publishedAt).getTime() -
              new Date(a?.firstPublishedDate ?? a?.publishedAt).getTime(),
          )
          .slice(0, 3)
      : data?.sort(
          (
            a: { publishedAt: string; firstPublishedDate: string },
            b: { publishedAt: string; firstPublishedDate: string },
          ) =>
            new Date(b?.firstPublishedDate ?? b?.publishedAt).getTime() -
            new Date(a?.firstPublishedDate ?? a?.publishedAt).getTime(),
        );

  console.log("data?.inside?.latestnews", refinedData);

  return (
    <ContentWrapper customStyle={props?.mainSectionContainer}>
      <ContentWrapper
        row
        center
        between
        customStyle={{
          ...styles.upperContainerStyle,
          marginTop: props?.throughWhichScreen === "SavedNews" ? 0 : vh(24),
        }}
      >
        {!props?.disableTitleHeader && (
          <TextWrapper
            h16
            semibold
            title="Latest news"
            style={styles.labelStyle}
          />
        )}
        {props?.throughWhichScreen === "HOME" && data?.length > 3 && (
          <ContentWrapper
            row
            center
            isDisabled={false}
            customStyle={{
              padding: 10,
              borderRadius: 4,
              backgroundColor: colors.green_0051511A,
            }}
            onPress={onViewAllPress}
          >
            <TextWrapper
              h12
              medium
              title="See all"
              style={styles.viewAllStyle}
            />
            <Icons.CircularForwardIcon />
          </ContentWrapper>
        )}
      </ContentWrapper>
      {data?.length > 0 ? (
        <ContentWrapper customStyle={{ flex: 1 }}>
          <FlatList
            data={refinedData}
            nestedScrollEnabled
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            style={styles.flatlistStyle}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.contentContainerStyle}
          />
        </ContentWrapper>
      ) : (
        <ErrorUI
          needDscOnly
          needIconOnly
          icon={<Icons.EmptyNewsIcon />}
          mainContainerStyle={styles.errorUIstyle}
          dsc={`No news to share right now \n Check back soon.`}
        />
      )}
    </ContentWrapper>
  );
};
