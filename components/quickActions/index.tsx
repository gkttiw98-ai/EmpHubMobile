import React from "react";
import { styles } from "./styles";
import { ErrorUI } from "../errorUI";
import { Icons } from "../../assets";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { vh } from "../../constant/dimensions";
import type { QuickActionItem } from "./@types";
import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import { useNavigation } from "@react-navigation/native";
import { logEvent } from "../../utils/firebase";

const QuickActions = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = React.useState([]);

  const onItemPres = async (item: QuickActionItem) => {
    await logEvent("quick_action_click", {
      action_name: item?.actionName,
    });
    // console.log('item after onPres is pressed', item);
    navigation.navigate("WebView", {
      info: { title: item?.actionName, webViewUrl: item?.url },
    });
  };

  const renderItems = (item: QuickActionItem, index: number) => {
    return (
      <ContentWrapper
        row
        center
        between
        key={index}
        isDisabled={false}
        onPress={() => onItemPres(item)}
        customStyle={{
          ...styles.item,
          marginBottom: vh(index < data?.length - 2 ? 15 : 0),
        }}
      >
        <TextWrapper
          h14
          regular
          numberOfLines={1}
          style={styles.itemText}
          title={item.actionName ?? "N/A"}
        />
        <Icons.RightArrowIcon style={styles.vector} />
      </ContentWrapper>
    );
  };

  const getActions = () => {
    getApiCall(endpoints.quickActions)
      .then(
        (response) => {
          console.log("response inside quick actions", response);
          setData(response?.data);
        },
        (error) => {
          console.log("error inside quick actions", error);
        },
      )
      .finally(() => {});
  };

  React.useEffect(() => {
    getActions();
  }, []);

  return (
    <ContentWrapper customStyle={styles.container}>
      <ContentWrapper customStyle={styles.header}>
        <TextWrapper h16 semibold title="Quick actions" style={styles.title} />
      </ContentWrapper>
      {data?.length ? (
        <ContentWrapper customStyle={styles.scrollViewContent} wrap>
          {(data ?? [])?.map(renderItems)}
        </ContentWrapper>
      ) : (
        <ErrorUI
          needDscOnly
          descStyle={styles.dscStyle}
          mainContainerStyle={styles.errorUIstyle}
          dsc={"No quick actions available right now"}
        />
      )}
    </ContentWrapper>
  );
};

export default QuickActions;
