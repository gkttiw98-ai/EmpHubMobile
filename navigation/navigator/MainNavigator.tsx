import React, { useRef } from "react";
import { Events } from "../../screens/events";
import { HomeScreen } from "../../screens/home";
import { TopSites } from "../../screens/topSites";
import HomeDrawerNavigator from "../drawerNavigation";
import SplashScreen from "../../screens/SplashScreen";
import linking, { LinkingConfig } from "../../../linking";
import PopularSearches from "../../screens/popularSearches";
import TopApplications from "../../screens/topApplications";
import { WebViewScreen } from "../../screens/webviewscreens";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createNavigationContainerRef,
  LinkingOptions,
  NavigationContainer,
  useNavigationContainerRef,
} from "@react-navigation/native";
import { logScreenView } from "../../utils/firebase";
import { useBottomSheetModal } from "@gorhom/bottom-sheet";
import RequestScreen from "../../screens/request";

export type RootStackParamList = {
  App: undefined;
  Splash: undefined;
  SignIn: undefined;
  WebView: undefined;
  HomeScreen: undefined;
  SearchScreen: undefined;
  UpcomingEvents: undefined;
  BottomTabScreen: undefined;
  PopularSearches: undefined;
  TopApplications: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

const MainNavigator: React.FC = () => {
  const navigationRef = useNavigationContainerRef();
  const routeNameRef = useRef<string | undefined>(undefined);
  const { dismissAll: dismissAllModals } = useBottomSheetModal()

  const handleStateChange = async () => {
    dismissAllModals()
    const currentRoute = navigationRef.getCurrentRoute()?.name;
    if (!currentRoute) return;

    if (routeNameRef.current !== currentRoute) {
      await logScreenView(currentRoute, currentRoute);
    }
    routeNameRef.current = currentRoute;
  };

  return (
    <NavigationContainer
      linking={linking as LinkingOptions<LinkingConfig>}
      ref={navigationRef}
      onReady={() => {
        const currentRoute = navigationRef.getCurrentRoute()?.name;
        routeNameRef.current = currentRoute;

        if (currentRoute) {
          logScreenView(currentRoute, currentRoute);
        }
      }}
      onStateChange={handleStateChange}
    >
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          contentStyle: { backgroundColor: "#fff" },
          gestureEnabled: false,
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="App"
          component={HomeDrawerNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="WebView"
          component={WebViewScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="UpcomingEvents"
          component={Events}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="BottomTabScreen"
          component={HomeDrawerNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PopularSearches"
          component={PopularSearches}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TopApplications"
          component={TopApplications}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TopSites"
          component={TopSites}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Requests"
          component={RequestScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;
