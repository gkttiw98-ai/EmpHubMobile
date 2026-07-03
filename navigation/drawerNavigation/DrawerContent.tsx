import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { CustomButton } from "../../components/customButton";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DrawerContentComponentProps } from "@react-navigation/drawer";
import { vh, vw } from "../../constant/dimensions";
import { hamburgerItems } from "../../utils/localData";
import { logEvent } from "../../utils/firebase";

const DrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const [MENU_ITEMS, setMenuItems] = React.useState<any>([]);
  const [info, setInfo] = React.useState({
    name: "",
    email: "",
    photoUrl: null,
  });

  const navigateToScreens = async (item: { item: string; url: string }) => {
    await logEvent("menu_open", {
      item_selected: item.item,
    });
    props?.navigation?.closeDrawer();
    if (item?.url?.includes("https://")) {
      props?.navigation.navigate("WebView", {
        info: {
          title: item?.item,
          webViewUrl: item?.url,
        },
      });
    } else {
      props?.navigation.navigate(item?.url);
    }
  };

  const renderMenuItem = (item: { item: string }, index: number) => (
    <ContentWrapper>
      <TouchableOpacity
        key={index}
        activeOpacity={0.6}
        style={styles.menuItem}
        onPress={() => navigateToScreens(item)}
      >
        <TextWrapper regular style={styles.menuLabel} title={item?.item} />
        <ContentWrapper customStyle={styles.rightIconWrapper}>
          <Icons.DrawerRightIcon />
        </ContentWrapper>
      </TouchableOpacity>
      {/* {(index == 0 || index == MENU_ITEMS?.length - 3) && (
        <ContentWrapper self customStyle={styles.spacer} />
      )} */}
    </ContentWrapper>
  );

  const userInfo = async () => {
    try {
      const result: any = await AsyncStorage.getItem("account");
      console.log("result from the userInfo", JSON.parse(result));
      const data = JSON.parse(result);
      setInfo((prev) => ({
        ...prev,
        name: data?.claims?.name,
        email: data?.username,
      }));
    } catch (error) {
      console.log("error inside userinfo", error);
    } finally {
    }
  };

  const hamburgerListing = () => {
    getApiCall(endpoints?.hamburgerList)
      .then(
        (response) => {
          console.log("response in the hamburger", response?.data);
          setMenuItems(response?.data ?? []);
        },
        (error) => {
          console.log("error in the hamburger", error);
        },
      )
      .finally(() => {
        setMenuItems((prev) => [
          ...prev,
          {
            item: hamburgerItems[1]?.item,
            url: hamburgerItems[1]?.url,
          },
          {
            item: hamburgerItems[2]?.item,
            url: hamburgerItems[2]?.url,
          },
        ]);
      });
  };

  console.log("menuitems", MENU_ITEMS);

  const getUserInfo = async () => {
    try {
      const response = await getApiCall("/api/v1/me");
      console.log("response inside the getUserInfo", response?.data);
      await AsyncStorage.setItem("userDetails", JSON.stringify(response?.data));
    } catch (error) {
      console.log("error inside the getUserInfo", error);
    }
  };

  console.log("photo in the drawer content", info);

  React.useEffect(() => {
    userInfo();
    getUserInfo();
    hamburgerListing();
  }, []);

  const onBackPress = () => {
    props?.navigation.goBack();
  };

  const onViewAccPress = async () => {
    await logEvent("view_account_click", {
      user_id: info.email,
    });
    props?.navigation.navigate("WebView", {
      info: {
        title: "View account",
        webViewUrl: "https://myaccount.microsoft.com/",
      },
    });
  };

  return null;
};

export default DrawerContent;
