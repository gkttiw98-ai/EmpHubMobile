import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Animated, TextInput } from "react-native";
import { getApiCall, postApiCall } from "../../api/authRequest";
import { endpoints } from "../../api/endpoints";
import { logEvent } from "../../utils/firebase";

export const usePopularSearches = () => {
  const DROPDOWN_ANIM_DURATION = 250;
  const CATEGORY_PARAM_MAP: Record<string, string> = {
    SharePoint: "sharepoint",
    Community: "community",
    "People assist": "people_assist",
  };
  const navigation = useNavigation<any>();
  const searchInputRef = React.useRef<TextInput>(null);
  const [selectedSource, setSelectedSource] =
    React.useState<string>("SharePoint");
  const [isDropdownOpen, setIsDropdownOpen] = React.useState<boolean>(false);
  const [searchText, setSearchText] = React.useState<string>("");
  const [isSearchFocused, setIsSearchFocused] = React.useState<boolean>(false);
  const [popularSearches, setPopularSearches] = React.useState<string[]>([]);
  const [isPopularSearchesLoading, setIsPopularSearchesLoading] =
    React.useState(false);
  const rotation = React.useRef(new Animated.Value(0)).current;
  const dropdownOpacity = React.useRef(new Animated.Value(0)).current;
  const dropdownTranslateY = React.useRef(new Animated.Value(-8)).current;

  // back button press animation
  const pressAnim = React.useRef(new Animated.Value(0)).current;

  const openDropdown = () => {
    setIsDropdownOpen(true);

    Animated.parallel([
      Animated.timing(rotation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dropdownOpacity, {
        toValue: 1,
        duration: DROPDOWN_ANIM_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(dropdownTranslateY, {
        toValue: 0,
        duration: DROPDOWN_ANIM_DURATION,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);

    Animated.parallel([
      Animated.timing(rotation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dropdownOpacity, {
        toValue: 0,
        duration: DROPDOWN_ANIM_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(dropdownTranslateY, {
        toValue: -8,
        duration: DROPDOWN_ANIM_DURATION,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const toggleDropdown = () => {
    if (isDropdownOpen) closeDropdown();
    else openDropdown();
  };

  React.useEffect(() => {
    fetchPopularSearches("sharepoint");
  }, [selectedSource]);

  const fetchPopularSearches = async (item: string) => {
    setIsPopularSearchesLoading(true);
    try {
      const response = await getApiCall<any>(
        `${endpoints.popularSearches}?category=${item}`,
      );
      console.log("response inside the popular searches", response);
      setPopularSearches(Array.isArray(response?.data) ? response?.data : []);
    } catch {
      setPopularSearches([]);
    } finally {
      setIsPopularSearchesLoading(false);
    }
  };

  const pushNavigation = async (keyword?: string) => {
    await logEvent("popular_search_click", {
      action_name: keyword,
    });

    switch (CATEGORY_PARAM_MAP[selectedSource]) {
      case "sharepoint":
        navigation.navigate("WebView", {
          info: {
            title: selectedSource,
            webViewUrl: `https://ukginc.sharepoint.com/_layouts/15/sharepoint.aspx?v=search&q=${keyword}`,
          },
        });
        break;
      case "community":
        navigation.navigate("WebView", {
          info: {
            title: selectedSource,
            webViewUrl: `https://library.ukg.com/search#q=${keyword}`,
          },
        });
        break;
      case "people_assist":
        navigation.navigate("WebView", {
          info: {
            title: selectedSource,
            webViewUrl: `https://ultimatekronosgroup.employee.hrsd.ultipro.com/search/${keyword}`,
          },
        });
        break;
    }
  };

  const searchKeyword = async () => {
    searchText?.length && pushNavigation(searchText);
    try {
      const res = await postApiCall(
        `${endpoints.search}?key=${searchText}&category=${CATEGORY_PARAM_MAP[selectedSource]}`,
        {},
      );

      console.log("API Response:", res);
    } catch (err) {
      console.log("API Error:", err);
    }
  };

  const onSearchPress = async () => {
    await logEvent("search_perform", {
      search_submit: searchText,
    });
    searchKeyword();
    searchInputRef.current?.focus();
  };

  const handleSelectSource = (item: string) => {
    console.log("handleSelectSource", CATEGORY_PARAM_MAP[item]);
    setSelectedSource(item);
    closeDropdown();
    fetchPopularSearches(CATEGORY_PARAM_MAP[item]);
  };

  const goBack = () => navigation.goBack();

  return {
    goBack,
    popularSearches,
    searchText,
    isSearchFocused,
    rotation,
    searchInputRef,
    pressAnim,
    toggleDropdown,
    searchKeyword,
    selectedSource,
    onSearchPress,
    pushNavigation,
    handleSelectSource,
    dropdownOpacity,
    dropdownTranslateY,
    isDropdownOpen,
    setSearchText,
    setIsSearchFocused,
    isPopularSearchesLoading,
  };
};
