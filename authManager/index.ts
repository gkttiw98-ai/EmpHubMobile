import { decode } from "base-64";
import { Platform } from "react-native";
import { Config } from "react-native-config";
import PublicClientApplication from "react-native-msal";
import { isEmulatorSync } from "react-native-device-info";
import AsyncStorage from "@react-native-async-storage/async-storage";

type AccountInfo = {
  username: string;
  claims: {
    name?: string;
    [key: string]: any;
  };
};

type TokenResult = {
  idToken: string;
  accessToken: string;
  account: AccountInfo;
};

type AuthConfig = {
  auth: {
    clientId?: string;
    authority?: string;
    redirectUri?: string;
  };
  androidConfigOptions?: {
    authorization_user_agent?: string;
    broker_redirect_uri_registered?: boolean;
  };
};

export class AuthManager {
  private static instance: typeof AuthManager;
  private static account: AccountInfo | null;
  private static tokenPromise: Promise<string> | null;
  private static scopes: string[] = [];
  private static readonly isDeviceEmulator = isEmulatorSync();

  private static readonly config: AuthConfig = {
    auth: {
      clientId: Config.MSAL_CLIENT_ID,
      authority: Config.MSAL_AUTHORITY,
      redirectUri: Platform.select({
        android: Config.MSAL_REDIRECT_URI_ANDROID,
        ios: Config.MSAL_REDIRECT_URI_IOS,
        default: undefined,
      }),
    },
    ...(Platform.OS === "android" && {
      androidConfigOptions: {
        broker_redirect_uri_registered: !AuthManager.isDeviceEmulator,
      },
    }),
  };

  static getInstance(): typeof AuthManager {
    if (!this.instance) {
      this.instance = this;
    }

    if (this.scopes.length === 0) {
      //IOS prod build and Android debug/prod build
      // this.scopes = [
      //   "api://0b1800ab-b3eb-46d9-b0de-489ea44d3408/access_as_user",
      // ];

      //IOS debug build
      this.scopes = [Config.MSAL_SCOPE_ID];
    }

    return this.instance;
  }

  static signIn = async (): Promise<void> => {
    (global as any).atob = decode;
    const pca = new PublicClientApplication(this.config);

    console.log("pca", pca);

    try {
      await pca.init();
    } catch (error) {
      console.error("Error initializing PCA. Check your MSAL config.", error);
    }

    try {
      const tokenRequest: Record<string, any> = {
        scopes: this.scopes,
      };

      if (Platform.OS === "ios") {
        tokenRequest.webviewParameters = {
          ios_presentationStyle: 3,
          ios_webviewType: 3,
        };
      }

      const result: TokenResult = await pca.acquireToken(tokenRequest);

      await AsyncStorage.setItem("userName", result.account.claims.name || "");
      await AsyncStorage.setItem("userEmail", result.account.username);
      await AsyncStorage.setItem("account", JSON.stringify(result.account));

      if (Platform.OS === "android" && !this.isDeviceEmulator) {
        const nonBrokeredConfig: AuthConfig = {
          ...this.config,
          androidConfigOptions: {
            broker_redirect_uri_registered: false,
            authorization_user_agent: "BROWSER",
          },
        };
      }
    } catch (error: any) {
      console.log("Error in signIn:", error, error.message);
      await this.signIn();
    }
  };

  static signOut = async (): Promise<void> => {
    await AsyncStorage.multiRemove(["userName", "userEmail", "account"]);
  };

  static fetchTokenDataFromStorage = async (): Promise<{
    userName: string | null;
    userEmail: string | null;
  }> => {
    const [userName, userEmail] = await Promise.all([
      AsyncStorage.getItem("userName"),
      AsyncStorage.getItem("userEmail"),
    ]);

    return { userName, userEmail };
  };

  static getAccessToken = async (): Promise<string> => {
    const pca = new PublicClientApplication(this.config);
    try {
      await pca.init();
    } catch (error) {
      console.error("Error initializing PCA for access token.", error);
    }

    try {
      const account = await this.getAccount(pca);
      const { accessToken } = await pca.acquireTokenSilent({
        scopes: this.scopes,
        account: account,
      });
      if (__DEV__) {
        console.log("[AuthManager] accessToken (dev only):", accessToken);
      }
      return accessToken;
    } catch (error) {
      console.error("Silent token acquisition failed:", error);
      if (!this.tokenPromise) {
        this.tokenPromise = (async () => {
          await this.signIn();
          const token = await this.getAccessToken();
          this.tokenPromise = null;
          return token;
        })();
      }
      return this.tokenPromise;
    }
  };

  static getAccount = async (
    pca: PublicClientApplication,
  ): Promise<AccountInfo | null> => {
    if (!this.account) {
      const storedAccount = await AsyncStorage.getItem("account");

      if (storedAccount) {
        this.account = JSON.parse(storedAccount);
      } else {
        const accounts = await pca.getAccounts();
        if (accounts.length > 0) {
          this.account = accounts[0] as AccountInfo;
        }
      }
    }
    return this.account;
  };
}
