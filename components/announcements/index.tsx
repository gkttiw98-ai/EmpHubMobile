import React from "react";
import styles from "./styles";
import { FrameSlider } from "../frameSlider";
import ContentWrapper from "../contentWrapper";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import { useNavigation } from "@react-navigation/native";
import { AnnouncementCards } from "../announcementCards";
import { logEvent } from "../../utils/firebase";

export const Announcements = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = React.useState([]);

  const handleNavigation = async (item: any, index: number) => {
    await logEvent("announcement_learn_more", {
      announcement_title: item?.title,
    });
    navigation.navigate("WebView", {
      info: { title: "Announcement", webViewUrl: item?.link?.Url },
    });
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    console.log("item, index in announcements", item, index);
    return (
      <AnnouncementCards
        item={item}
        index={index}
        dataLength={data?.length - 1}
        handleNavigation={() => handleNavigation(item, index)}
      />
    );
  };

  const getAnnouncements = () => {
    getApiCall(endpoints.announcements)
      .then(
        (response) => {
          console.log("response in the announcements", response);
          setData(response?.data);
        },
        (error) => {
          console.log("error in the announcements", error);
        },
      )
      .finally(() => {});
  };

  React.useEffect(() => {
    getAnnouncements();
  }, []);

  return (
    <ContentWrapper>
      <FrameSlider
        data={data?.slice(0, 5)}
        renderItem={renderItem}
        flatlistStyle={styles.flatlistStyle}
        slidingPaginationContainer={styles.paginationStyle}
        onSlideDirection={async (dir) => {
          await logEvent("announcement_swipe", {
            direction: dir,
          });
        }}
      />
    </ContentWrapper>
  );
};
