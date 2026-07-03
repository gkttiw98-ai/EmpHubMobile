import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import colors from "../../constant/colors";
import { CategoryTag } from "../categoryTag";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import Toast from "react-native-toast-message";
import { endpoints } from "../../api/endpoints";
import { vh, vw } from "../../constant/dimensions";
import { getApiCall, patchApiCall } from "../../api/authRequest";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Platform,
  TextInput,
  type KeyboardEvent,
} from "react-native";
import {
  BottomSheetFlatList,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { useEffect } from "react";
import { CONFIG_APPROVAL, formatDate } from "../../utils/commonFunctions";
import { logEvent } from "../../utils/firebase";

export const ReqInfoModal = (props: ReqInfoModalProps) => {
  const [loader, setLoader] = React.useState(true);
  const [btnLoader, setBtnLoader] = React.useState(false);
  const [data, setData] = React.useState({} as FieldItem);
  const [info, setInfo] = React.useState({ comment: "", selectedState: "" });
  const [buttonMap, setButtonMap] = React.useState([
    { name: "Approve", active: false },
    { name: "Reject", active: false },
  ]);

  const refinedData: FieldItem = props?.selectedTab == 0 ? data : props?.item;

  const config = CONFIG_APPROVAL(refinedData as any)?.[props?.modalTitle] ?? {
    left: [],
    right: [],
  };
  const listRef =
    React.useRef<React.ComponentRef<typeof BottomSheetFlatList>>(null);
  const commentHeightRef = React.useRef(0);
  const [keyboardInset, setKeyboardInset] = React.useState(0);

  React.useEffect(() => {
    if (props?.selectedTab == 0) {
      getApiCall(`${endpoints.requestDetails}/${props?.item?.sys_id}`)
        .then(
          (res) => {
            console.log("response inside myreqmodal", res?.data[0]);
            setData(res?.data?.[0]);
          },
          () => {},
        )
        .finally(() => {
          setLoader(false);
        });
    } else {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    }
  }, []);

  const handleKeyboardDidShow = React.useCallback((e: KeyboardEvent) => {
    setKeyboardInset(e.endCoordinates.height);
  }, []);

  const handleKeyboardDidHide = React.useCallback(() => {
    setKeyboardInset(0);
  }, []);
  const subscribeKeyboardInsetListeners = () => {
    const showSub = Keyboard.addListener(
      "keyboardDidShow",
      handleKeyboardDidShow,
    );
    const hideSub = Keyboard.addListener(
      "keyboardDidHide",
      handleKeyboardDidHide,
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  };

  const scrollListForKeyboardInset = (inset: number) => {
    if (inset > 0) {
      listRef.current?.scrollToOffset({
        offset: inset - vh(140),
        animated: true,
      });
    } else {
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    }
  };
  
  const onCommentContentSizeChange = (e: any) => {
    commentHeightRef.current = e?.nativeEvent?.contentSize?.height || 0;
    scrollListForKeyboardInset(keyboardInset + commentHeightRef.current);
  };

  useEffect(() => {
    scrollListForKeyboardInset(keyboardInset + commentHeightRef.current);
  }, [keyboardInset]);

  React.useEffect(() => {
    return subscribeKeyboardInsetListeners();
  }, []);

  const onCommentTyping = (text: string) => {
    setInfo((prev) => ({ ...prev, comment: text }));
  };

  const layoutHandler = (area: number) => {
    return { width: vw(140) };
  };

  const onRadioBtnPress = async ({ action, index }: ApprovalTypes) => {
    setInfo((prev) => ({
      ...prev,
      selectedState: index === 0 ? "approved" : "rejected",
    }));
    setButtonMap((prev) => {
      return prev?.map((item, idx) => {
        return { ...item, active: index === idx };
      });
    });

    await logEvent("approval_action", {
      ticket_no: props?.item?.number ?? props?.item?.task_number,
      action: index === 0 ? "Approve" : "Reject",
    });
  };

  const toastMsg = () => {
    if (buttonMap[0].active) {
      return "Approval submitted successfully";
    }
    if (buttonMap[1].active) {
      return "Approval rejected successfully";
    }
  };

  const onApproveRejectPress = async () => {
    await logEvent("request_view_details", {
      ticket_no: props?.item?.number ?? props?.item?.task_number,
      action: info?.selectedState === "approved" ? "Approve" : "Reject",
    });
    setBtnLoader(true);
    const params = {
      state: info?.selectedState,
      ...(info?.comment?.trim()?.length > 0 && { comments: info.comment }),
    };
    patchApiCall(`${endpoints.approval}/${props?.item?.sys_id}`, params)
      .then(
        (res) => {
          console.log("response inside submission", res?.data?.status_code);
          if (res?.data?.status_code == 200) {
            props?.onCrossIconPress();
            props?.onStatePress();
            setTimeout(() => {
              Toast.show({
                type: "success",
                text1: toastMsg(),
                position: "bottom",
              });
            }, 1000);
          }
        },
        (err) => {
          setTimeout(() => {
            Toast.show({
              type: "error",
              text1: "Something went wrong",
              position: "bottom",
            });
          }, 1000);
          console.log("error inside submission", err);
        },
      )
      .finally(() => {
        setBtnLoader(false);
      });
  };

  const FieldItem = ({ label, value, index }: Field) => (
    <ContentWrapper customStyle={styles.fieldItem}>
      <TextWrapper h12 regular style={styles.headingStyle} title={label} />
      <TextWrapper
        h14
        regular
        title={value}
        numberOfLines={1}
        style={[styles.valueText, layoutHandler(index)]}
      />
    </ContentWrapper>
  );

  const mapList = () => {
    return (
      <ContentWrapper customStyle={styles.approvalBox}>
        {buttonMap?.map((action, index) => (
          <CustomButton
            key={index}
            title={action?.name}
            buttonDisabled={false}
            customTextStyle={styles.approvalText}
            containerStyle={
              [
                styles.approvalBtn,
                index === 0 && styles.approvalBtnDivider,
              ] as any
            }
            iconNtextContainerStyle={styles.reverseRow}
            onButtonPress={() =>
              onRadioBtnPress({ action: action, index: index })
            }
            icon={
              (!action?.active
                ? Icons.EmptyCircleIcon
                : Icons.CheckRadioIcon) as any
            }
          />
        ))}
      </ContentWrapper>
    );
  };

  const checkEnable = () => {
    if (info?.selectedState === "rejected" && info?.comment?.length > 0) {
      return true;
    } else if (info?.selectedState === "approved") {
      return true;
    }
  };

  const TaskInput = Platform.OS === "ios" ? BottomSheetTextInput : TextInput;

  const renderItem = () => (
    <ContentWrapper customStyle={styles.container}>
      {loader ? (
        <ActivityIndicator size={"large"} style={{ height: vh(300) }} />
      ) : (
        <React.Fragment>
          <ContentWrapper row between center>
            <TextWrapper h18 title={props?.modalTitle || "-"} semibold />
            <CustomButton
              buttonDisabled={false}
              icon={Icons.crossIcon as any}
              onButtonPress={props?.onCrossIconPress}
            />
          </ContentWrapper>
          <ContentWrapper self customStyle={styles.spacer} />
          <ContentWrapper row center between>
            <ContentWrapper row center>
              <CategoryTag
                titleStyle={styles.ticketStyle}
                customTagStyle={styles.capsuleStyle}
                title={(data?.number ?? props?.item?.task_number) || "-"}
              />
              {props?.selectedTab == 0 && (
                <CategoryTag
                  titleStyle={styles.titleStyle}
                  title={data?.priority || "-"}
                  customTagStyle={
                    [styles.capsuleStyle, styles.priorityTag] as any
                  }
                />
              )}
            </ContentWrapper>
            <TextWrapper
              h12
              regular
              style={{ color: colors.black }}
              title={(data?.state ?? props?.item?.approvalState) || "-"}
            />
          </ContentWrapper>
          <TextWrapper
            h16
            medium
            numberOfLines={2}
            style={styles.title}
            title={
              (data?.short_description ?? props?.item?.taskShortDescription) ||
              "-"
            }
          />
          {props?.selectedTab == 0 && (
            <TextWrapper
              h14
              regular
              numberOfLines={2}
              style={styles.description}
              title={
                (data?.description ?? props?.item?.taskShortDescription) || "-"
              }
            />
          )}
          <TextWrapper
            h12
            regular
            style={styles.timeText}
            title={formatDate(
              data?.sys_updated_on ?? props?.item?.approval_updated_on,
            )}
          />
          <ContentWrapper row between customStyle={styles.infoContainer}>
            <ContentWrapper>
              {config.left.map((item: {}, index: number) => (
                <FieldItem
                  index={index}
                  key={`left-${index}`}
                  {...(item as any)}
                />
              ))}
            </ContentWrapper>

            <ContentWrapper>
              {config.right.map((item: {}, index: number) => (
                <FieldItem
                  index={index}
                  key={`right-${index}`}
                  {...(item as any)}
                />
              ))}
            </ContentWrapper>
          </ContentWrapper>
          {props?.modalTitle === "Approvals" && (
            <ContentWrapper>
              <TextWrapper
                h12
                regular
                title={"Approvals"}
                style={styles.headingStyle}
              />
              {mapList()}
              <TextWrapper
                h12
                regular
                title={"Comment*"}
                style={[styles.headingStyle, styles.commentTxtStyle]}
              />
              <TaskInput
                multiline
                scrollEnabled
                // maxLength={200}
                value={info?.comment}
                placeholder="Comment"
                style={styles.commentStyle}
                onChangeText={onCommentTyping}
                onContentSizeChange={onCommentContentSizeChange}
              />
              <CustomButton
                title="Submit"
                loader={btnLoader}
                loaderColor={colors.green_005151}
                buttonDisabled={!checkEnable()}
                customTextStyle={{
                  ...styles.ctaText,
                  color: checkEnable()
                    ? colors.green_005151
                    : colors.grey_757575,
                }}
                onButtonPress={onApproveRejectPress}
                containerStyle={
                  [
                    styles.ctaBtn,
                    styles.submitBtnStyle,
                    {
                      borderColor: checkEnable()
                        ? colors.green_005151
                        : colors.grey_757575,
                    },
                  ] as any
                }
              />
            </ContentWrapper>
          )}
          <CustomButton
            buttonDisabled={false}
            title="View more details"
            containerStyle={styles.ctaBtn}
            customTextStyle={styles.ctaText}
            onButtonPress={() => props?.onButtonPress(refinedData)}
          />
        </React.Fragment>
      )}
    </ContentWrapper>
  );

  return (
    <BottomSheetFlatList
      ref={listRef}
      data={[0]}
      keyExtractor={(item) => `${item}`}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator
      renderItem={renderItem}
    />
  );
};
