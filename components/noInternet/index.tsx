import React from "react";
import NetInfo from "@react-native-community/netinfo";
import { Icons } from "../../assets";
import ContentWrapper from "../contentWrapper";
import { TextWrapper } from "../textWrapper";
import styles from "./style";

export const useInternetOnline = () => {
  const [isOnline, setIsOnline] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOnline(state.isConnected === true);
    });

    return () => unsubscribe();
  }, []);

  return isOnline;
};

const NoInternet = () => {
  return (
    <ContentWrapper center needLinearGradientView customStyle={styles.container}>
      <Icons.NoInternetIcon style={styles.icon} />
      <TextWrapper
        h20
        semibold
        align
        title="Oops! something went wrong"
        style={styles.title}
      />
      <TextWrapper
        h14
        align
        regular
        style={styles.subtitle}
        title={`Please check your connection\nand try again.`}
      />
    </ContentWrapper>
  );
};

export default NoInternet;
