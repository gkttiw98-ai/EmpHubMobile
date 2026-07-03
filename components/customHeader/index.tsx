import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import { TextWrapper } from "../textWrapper";
import { CustomHeaderProps } from "./@types";
import ContentWrapper from "../contentWrapper";
import { vh, vw } from "../../constant/dimensions";
import { Alert, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DrawerActions, useIsFocused } from "@react-navigation/native";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import ProfileContent from "../../navigation/drawerNavigation/ProfileContent";
import { logEvent } from "../../utils/firebase";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

export const CustomHeader = (props: CustomHeaderProps) => {
  const bottomSheetRef = React.useRef(null);
  const [info, setInfo] = React.useState<any>({
    name: "",
    email: "",
    photo: null,
  });

  const handleOpenDrawer = async () => {
    await logEvent("profile_icon_click");
    props?.navigation?.dispatch(DrawerActions.openDrawer());
  };

  const handler = info?.name?.length
    ? info?.name
        ?.trim()
        .split(" ")
        .map((word: any) => word?.[0])
        .join("")
        .toUpperCase()
    : "N/A";

  const navigationToScreen = () => {
    props?.navigatingTo?.();
  };

  const userInfo = async () => {
    try {
      const result = await AsyncStorage.getItem("account");
      const response = await AsyncStorage.getItem("photo");
      console.log("result of photo from storage", response);
      const data = JSON.parse(result);
      setInfo((prev: any) => ({
        ...prev,
        name: data?.claims?.name,
        email: data?.username,
        photo: response,
      }));
    } catch (error) {
      console.log("error inside userinfo", error);
    }
  };

  const isfocused = useIsFocused();

  React.useEffect(() => {
    userInfo();
  }, [isfocused]);

  const onDismiss = () => {
    bottomSheetRef.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const toggleBottomSheet = () => {
    bottomSheetRef.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const renderBackdrop = React.useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        opacity={0.5}
        appearsOnIndex={0}
        pressBehavior="close"
        disappearsOnIndex={-1}
      />
    ),
    [],
  );

  const hitslop = { left: vw(70), right: vw(70), top: vh(40), bottom: vh(40) };

  return (
    <ContentWrapper customStyle={[styles.container, props.containerStyle]}>
      <ContentWrapper row center between>
        <TouchableOpacity
          style={{
            paddingRight: props?.needBackIcon ? 10 : 0,
          }}
          hitSlop={hitslop}
          onPress={
            props?.needBackIcon ? props?.onLeftIconPress : toggleBottomSheet
          }
        >
          {props?.needBackIcon ? (
            <Icons.BackButtonIcon />
          ) : (
            <ContentWrapper
              center
              justifyCenter
              customStyle={styles.avatarStyle}
            >
              {!info?.photo ? (
                <TextWrapper h12 bold title={handler} />
              ) : (
                <Image
                  source={{ uri: info?.photo }}
                  style={styles.avatarIconStyle}
                />
              )}
            </ContentWrapper>
          )}
        </TouchableOpacity>
        <ContentWrapper row center between customStyle={styles.innerContainer}>
          {props?.screenName?.length ? (
            <TextWrapper
              h18
              semibold
              title={props?.screenName}
              style={styles.screenName}
            />
          ) : (
            <Icons.CommonLogoIcon />
          )}
          {props?.needSearchIcon && (
            <Icons.SearchHeaderIcon onPress={navigationToScreen} />
          )}
        </ContentWrapper>
      </ContentWrapper>

      <BottomSheetModal
        index={0}
        ref={bottomSheetRef}
        enablePanDownToClose
        onDismiss={onDismiss}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView
          style={{
            flex: 1,
          }}
        >
          <ProfileContent
            navigation={props?.navigation}
            bottomSheetRef={bottomSheetRef}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </ContentWrapper>
  );
};
