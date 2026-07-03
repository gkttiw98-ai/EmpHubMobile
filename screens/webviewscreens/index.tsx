import styles from "./styles";
import { Icons } from "../../assets";
import WebView from "react-native-webview";
import useWebViewScreen from "./container";
import ContentWrapper from "../../components/contentWrapper";
import { CustomHeader } from "../../components/customHeader";
import { ActivityIndicator, StyleSheet } from "react-native";
import { vh } from "../../constant/dimensions";

export const WebViewScreen = () => {
  const {
    uri,
    route,
    loading,
    cookiesReady,
    onLoadEnd,
    onLoadStart,
    onLeftIconPress,
    orientationChecker,
  } = useWebViewScreen();

  return (
    <ContentWrapper
      needNotchInset
      customStyle={[
        styles.mainContainer,
        route?.info?.title?.toLocaleLowerCase() === "tavi" && {
          paddingBottom: vh(50),
        },
      ]}
    >
      {!orientationChecker ? (
        <CustomHeader
          needBackIcon
          screenName={route?.info?.title}
          onLeftIconPress={onLeftIconPress}
          containerStyle={styles.headerContainerStyle}
        />
      ) : (
        <Icons.crossIcon style={styles.iconStyle} onPress={onLeftIconPress} />
      )}
      <ContentWrapper customStyle={styles.webViewInnerContainer}>
        {cookiesReady && (
          <WebView
            javaScriptEnabled
            domStorageEnabled
            source={{ uri: uri }}
            sharedCookiesEnabled
            useSharedProcessPool
            allowsFullscreenVideo
            onLoadEnd={onLoadEnd}
            thirdPartyCookiesEnabled
            onLoadStart={onLoadStart}
            allowsInlineMediaPlayback
            style={styles.webViewStyle}
            mediaPlaybackRequiresUserAction={false}
          />
        )}
      </ContentWrapper>
      {loading && (
        <ActivityIndicator size="large" style={StyleSheet.absoluteFill} />
      )}
    </ContentWrapper>
  );
};
