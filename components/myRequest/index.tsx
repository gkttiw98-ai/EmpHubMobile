import React from "react";
import styles from "./styles";
import { ErrorUI } from "../errorUI";
import { Icons } from "../../assets";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import { CategoryTag } from "../categoryTag";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import { Platform, FlatList } from "react-native";
import { formatDate } from "../../utils/commonFunctions";

export const MyRequestSection = (props: MyRequestProps) => {
  console.log("requestapproval", props?.data);
  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <React.Fragment>
        {index !== 0 && <ContentWrapper self customStyle={styles.spacer} />}
        <ContentWrapper
          between
          isDisabled={false}
          customStyle={styles.itemContainer}
          onPress={() => props?.onItemPress?.(item)}
        >
          <ContentWrapper row center between>
            <CategoryTag
              customTagStyle={styles.capsuleStyle}
              titleStyle={styles.capsuleTitleStyle}
              title={item?.number ?? item?.task_number ?? "-"}
            />
            <TextWrapper
              h12
              medium
              style={{
                color:
                  (item?.state ?? item?.approvalState).toLowerCase() ===
                  "approved"
                    ? colors.green_005151
                    : colors.black_424242,
              }}
              title={item?.state ?? item?.approvalState ?? "-"}
            />
          </ContentWrapper>
          <TextWrapper
            h14
            regular
            numberOfLines={1}
            style={{ width: "88%", color: colors.black_212121 }}
            title={item?.short_description ?? item?.taskShortDescription ?? "-"}
          />
          <TextWrapper
            h12
            regular
            style={{ color: colors.black_424242 }}
            title={formatDate(
              item?.sys_updated_on ?? item?.approval_created_on,
            )}
          />
        </ContentWrapper>
        {props?.needButton && (
          <CustomButton
            buttonDisabled={false}
            title="View details to approve"
            customTextStyle={styles.viewDetail}
            containerStyle={styles.viewReqStyle}
            onButtonPress={() => props?.onViewBtnPress?.(item)}
          />
        )}
      </React.Fragment>
    );
  };

  const listFooterComponent = () => (
    <CustomButton
      title="See all"
      buttonDisabled={false}
      customTextStyle={styles.titleStyle}
      containerStyle={styles.listFooterBtnStyle}
      onButtonPress={props?.onSeeAllButtonPress}
    />
  );

  const listEmptyComponent = () => (
    <ErrorUI
      needDscOnly
      needIconOnly
      dsc={props?.errMsg}
      descStyle={styles.descStyle}
      btnTitle={"Go to ServiceNow"}
      innerContainer={{ width: "100%" }}
      icon={<Icons.RequestApproveIcon />}
      onButtonPress={props?.onSeeAllButtonPress}
      mainContainerStyle={styles.errorUImainContainer}
    />
  );

  return (
    <ContentWrapper customStyle={styles.container}>
      <FlatList
        renderItem={renderItem}
        data={props?.data ?? []}
        style={props?.data?.length ? styles.flatlistStyle : null}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={
          props?.data?.length > 0 ? listFooterComponent : null
        }
        contentContainerStyle={
          props?.data?.length
            ? styles.flatlistContainer
            : Platform.OS === "ios"
            ? styles.flatlistContentContaineriOS
            : null
        }
        refreshing={props?.refresh}
        onRefresh={props?.onRefresh}
        alwaysBounceVertical={true}
        bounces={true}
      />
    </ContentWrapper>
  );
};
