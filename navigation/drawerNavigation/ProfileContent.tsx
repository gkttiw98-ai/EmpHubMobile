import { Image, Platform, StyleSheet } from "react-native";
import { Icons } from "../../assets";
import ContentWrapper from "../../components/contentWrapper";
import { CustomButton } from "../../components/customButton";
import { TextWrapper } from "../../components/textWrapper";
import { vh, vw } from "../../constant/dimensions";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../../constant/colors";
import constant from "../../constant";
import DeviceInfo from "react-native-device-info";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ProfileContentProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  navigation: any;
}

export default function ProfileContent(props: ProfileContentProps) {
  const [info, setInfo] = React.useState<unknown>({
    name: "",
    email: "",
    photoUrl: null,
  });

  const photos = async () => {
    try {
      const response = await AsyncStorage.getItem("photo");
      setInfo((prev) => ({
        ...prev,
        photoUrl: response ?? "",
      }));
      console.log("response inside photourl", response);
    } catch (error) {
      console.log("error inside photourl", error);
    }
  };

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
      photos();
    }
  };

  React.useEffect(() => {
    userInfo();
  }, []);

  const onViewAccPress = () => {
    props?.bottomSheetRef.current?.close();
    props?.navigation.navigate("WebView", {
      info: {
        title: "View account",
        webViewUrl: "https://myaccount.microsoft.com/",
      },
    });
  };

  const { top, bottom } = useSafeAreaInsets();

  return (
    <ContentWrapper
      justifyCenter
      customStyle={[
        styles.profileRow,
        Platform.OS !== "ios" && { bottom: bottom, paddingTop: vh(35) },
      ]}
    >
      <ContentWrapper center justifyCenter customStyle={styles.profileImage}>
        {!info?.photoUrl ? (
          <TextWrapper
            h22
            semibold
            title={info?.name
              ?.trim()
              .split(" ")
              .map((word) => word?.[0])
              .join("")
              .toUpperCase()}
          />
        ) : (
          <Image
            style={styles.photoUrlStyle}
            source={{ uri: info?.photoUrl ?? "" }}
          />
        )}
      </ContentWrapper>
      <TextWrapper
        h16
        semibold
        numberOfLines={2}
        style={styles.name}
        title={info?.name ?? "-"}
      />
      <TextWrapper
        h14
        regular
        numberOfLines={1}
        style={styles.email}
        title={info?.email ?? "-"}
      />
      <CustomButton
        title="View account"
        buttonDisabled={false}
        onButtonPress={onViewAccPress}
        customTextStyle={styles.textStyle}
        containerStyle={styles.buttonContainerStyle}
      />
      <TextWrapper
        h12
        semibold
        style={styles.version}
        title={"v" + DeviceInfo.getVersion()}
      />
    </ContentWrapper>
  );
}

const styles = StyleSheet.create({
  version: {
    marginTop: 10,
    paddingVertical: vh(5),
    color: colors.green_13352C,
    textAlign: "center",
  },
  profileRow: {
    padding: vw(24),
    gap: constant.vh(10),
  },
  profileImage: {
    width: vw(60),
    height: vw(60),
    overflow: "hidden",
    borderRadius: "50%",
    alignSelf: "center",
    backgroundColor: colors.border_0051511A,
  },
  nameEmailContainer: {
    flex: 1,
  },
  name: {
    color: colors.text_182230,
    textAlign: "center",
  },
  email: {
    color: colors.black_424242,
    textAlign: "center",
  },
  textStyle: {
    color: colors.white_FFFFFF,
  },
  buttonContainerStyle: {
    borderRadius: 10,
    paddingVertical: vh(10),
    paddingHorizontal: vw(16),
    backgroundColor: colors.green_005151,
    marginTop: vh(12),
  },
  photoUrlStyle: { height: "100%", width: "100%" },
});
