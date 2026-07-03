import AsyncStorage from "@react-native-async-storage/async-storage";
import analytics from "@react-native-firebase/analytics";
import crashlytics from "@react-native-firebase/crashlytics";
import { Alert } from "react-native";

// App open event
analytics().logAppOpen();
crashlytics().log("App started.");

// export const userInfo = async () => {
//   try {
//     const response = await AsyncStorage.getItem("userDetails");
//     console.log("response in the end ------->", JSON.parse(response));
//     return response;
//   } catch (error) {
//     console.log("error in the end ------->", error);
//   }
// };

// Screen view tracking
export const logScreenView = (
  screenName: string,
  screenClass: string,
): Promise<void> => {
  return analytics().logScreenView({
    screen_name: screenName,
    screen_class: screenClass,
  });
};

// Custom event
export const logEvent = async (
  eventName: string,
  params: Record<string, any> = {},
): Promise<void> => {
  try {
    const response = await AsyncStorage.getItem("userDetails");
    console.log("response from the asyncStorage", response);
    const res = JSON.parse(response);
    console.log("sadadasdadasd------------->>>>>", {
      ...params,
      departemnt: res?.department,
      employeeId: res?.employee_id,
      division: res?.division,
      jobTitle: res?.jobTitle,
    });
    return analytics().logEvent(eventName, {
      ...params,
      departemnt: res?.department,
      employeeId: res?.employee_id,
      division: res?.division,
      jobTitle: res?.jobTitle,
    });
  } catch (error: any) {
    console.log("object AsyncStorage", error);
  }
};

// Crashlytics logging
export const logError = (error: Error, context: string = ""): void => {
  if (context) {
    crashlytics().log(context);
  }
  crashlytics().recordError(error);
};

// Custom key for debugging

export const setCustomKey = async (
  key: string,
  value: string | number | boolean,
): Promise<void> => {
  await crashlytics().setAttribute(key, String(value));
};

// Force a crash for testing
export const triggerCrash = (): void => {
  crashlytics().crash();
};
