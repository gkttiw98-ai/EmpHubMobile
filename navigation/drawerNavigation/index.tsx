import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import DrawerContent from "./DrawerContent";
import BottomTab from "../bottom-tabs";

export type HomeDrawerParamList = {
  BottomTab: undefined;
};

const Drawer = createDrawerNavigator<HomeDrawerParamList>();

const HomeDrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        swipeEdgeWidth: 0,
        headerShown: false,
        drawerType: "front",
        overlayColor: "#000000B2",
        drawerStyle: {
          width: "78%",
        },
      }}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      <Drawer.Screen name="BottomTab" component={BottomTab} />
    </Drawer.Navigator>
  );
};

export default HomeDrawerNavigator;

