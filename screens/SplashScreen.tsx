import {
  Linking,
  Platform,
  StatusBar,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from "react-native";
import React from "react";
import { Icons } from "../assets";
import colors from "../constant/colors";
import { TextWrapper } from "../components/textWrapper";
import ContentWrapper from "../components/contentWrapper";
import Animated, { FadeIn } from "react-native-reanimated";
import { AuthManager as AuthManagerClass } from "../authManager";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/navigator/MainNavigator";

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, "Splash">;

const AuthManager = AuthManagerClass.getInstance();

// const { AppInstalled } = NativeModules;

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const { width, height } = Dimensions.get("screen");
  const [installed, setInstalled] = React.useState(true);

  const checkMicrosoftAuthenticator = async () => {
    try {
      const supported = await Linking.canOpenURL("msauthv2://");

      if (supported || Platform.OS === "android") {
        setInstalled(true);
        setTimeout(async () => {
          try {
            const asyncStorageResponse = await AsyncStorage.getItem("token");
            console.log("inside asyncStorageResponse", asyncStorageResponse);
            if (asyncStorageResponse?.length) {
              const response = await AuthManager.getAccessToken();
              console.log("response for sign in", response);
            } else {
              await AuthManager.signIn();
            }
            navigation.reset({
              index: 0,
              routes: [{ name: "App" }],
            });
          } catch (error) {
            console.log("error while entering the project", error);
          }
        }, 2000);
      } else {
        setInstalled(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    checkMicrosoftAuthenticator();
  }, []);

  return (
    <ContentWrapper center customStyle={styles.containerStyle}>
      <StatusBar
        barStyle="light-content"
        translucent={Platform.OS === "android"}
        backgroundColor="transparent"
      />
      <ImageBackground
        source={require("../assets/images/ukgCommon3xLogo.png")}
        style={{
          ...styles.imgBackground,
          ...StyleSheet.absoluteFill,
          height: height,
          width: width,
        }}
      >
        <Icons.UkgCommonsIcon />
      </ImageBackground>
      {!installed && (
        <Animated.View entering={FadeIn.duration(700)}>
          <ContentWrapper row center between customStyle={styles.bottomStyle}>
            <Icons.AuthAlertIcon />
            <TextWrapper
              h12
              regular
              style={styles.notInstalled}
              title={`To access UKG Commons, Microsoft\nAuthenticator app must be installed on your\ndevice. Please install it via Company Portal.`}
            />
          </ContentWrapper>
        </Animated.View>
      )}
    </ContentWrapper>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  imgBackground: {
    alignItems: "center",
    justifyContent: "center",
  },
  bottomStyle: {
    width: "90%",
    borderRadius: 6,
    marginBottom: 50,
    backgroundColor: "#0000001A",
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  notInstalled: {
    width: "90%",
    marginLeft: 12,
    color: "#FFFFFFE5",
    lineHeight: 18,
  },
  containerStyle: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: colors.green_005151,
  },
});
