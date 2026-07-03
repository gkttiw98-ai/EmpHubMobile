import React from "react";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import { useNavigation } from "@react-navigation/native";

export const useTopSites = () => {
  const navigation = useNavigation<any>();
  const [list, setList] = React.useState([]);
  const [loader, setLoader] = React.useState(true);

  const navigatingToSearches = () => {
    navigation.navigate("PopularSearches");
  };

  const onBackPress = () => {
    navigation.goBack();
  };

  const getTopSiteList = () => {
    getApiCall(endpoints.topSites)
      .then(
        (response) => {
          console.log("response inside the top sites", response);
          setList(response?.data ?? []);
        },
        () => {},
      )
      .finally(() => {
        setLoader(false);
      });
  };

  React.useEffect(() => {
    getTopSiteList();
  }, []);

  const navigateToLinks = (item: { hubname: string; hublink: string }) => {
    // console.log("item inside topsites", item)
    navigation.navigate("WebView", {
      info: {
        title: item?.hubname,
        webViewUrl: item?.hublink,
      },
    });
  };

  return {
    list,
    loader,
    navigation,
    onBackPress,
    navigateToLinks,
    navigatingToSearches,
  };
};
