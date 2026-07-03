import styles from "./styles";
import { Icons } from "../../assets";
import React, { useState } from "react";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import Clipboard from "@react-native-clipboard/clipboard";
import { openExternalApp } from "../../utils/commonFunctions";
import {
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  Platform,
  InteractionManager,
  type KeyboardEvent,
} from "react-native";
import { logEvent } from "../../utils/firebase";
import {
  BottomSheetFlatList,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { vh } from "../../constant/dimensions";

type SectionType = "link" | "teams" | "outlook";

export const ShareNewsModal = (props: {
  closeSheet: () => void;
  shareInfo: { sub: string; body: string };
}) => {
  const [loader, setLoader] = React.useState(false);
  const [teams, setTeams] = React.useState(
    `Check out this from UKG Commons: ${props?.shareInfo?.body}`,
  );
  const [outlookInfo, setOutlookInfo] = useState({
    sub: props?.shareInfo?.sub ?? "",
    body: props?.shareInfo?.body ?? "",
  });
  const [activeSection, setActiveSection] = useState<SectionType>("link");
  const [copied, setCopied] = useState(false);
  const listRef =
    React.useRef<React.ComponentRef<typeof BottomSheetFlatList>>(null);
  const [keyboardInset, setKeyboardInset] = React.useState(0);

  const getKeyboardScrollOffset = React.useCallback(
    (inset: number) => {
      if (inset <= 0) {
        return 0;
      }
      const buffer = activeSection === "teams" ? vh(180) : vh(140);
      return Math.max(inset - buffer, 0);
    },
    [activeSection],
  );

  const handleInputChange = (key: "sub" | "body", value: string) => {
    setOutlookInfo((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  React.useEffect(() => {
    setOutlookInfo({
      sub: props?.shareInfo?.sub ?? "",
      body: props?.shareInfo?.body ?? "",
    });
  }, [props?.shareInfo?.sub]);

  React.useEffect(() => {
    if (props?.shareInfo?.sub?.length && props?.shareInfo?.body?.length) {
      setTimeout(() => {
        setLoader(false);
      }, 500);
    }
  }, []);

  const ctaText = () => (activeSection === "link" ? "Copy link" : "Share");

  const handleKeyboardDidShow = React.useCallback((e: KeyboardEvent) => {
    setKeyboardInset(e.endCoordinates.height);
  }, []);

  const handleKeyboardDidHide = React.useCallback(() => {
    setKeyboardInset(0);
  }, []);

  const scrollListForKeyboardInset = React.useCallback(
    (inset: number) => {
      const runScroll = () => {
        listRef.current?.scrollToOffset({
          offset: getKeyboardScrollOffset(inset),
          animated: true,
        });
      };

      InteractionManager.runAfterInteractions(() => {
        requestAnimationFrame(runScroll);
      });
    },
    [getKeyboardScrollOffset],
  );

  React.useEffect(() => {
    scrollListForKeyboardInset(keyboardInset);
  }, [keyboardInset, scrollListForKeyboardInset]);

  React.useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [activeSection]);

  React.useEffect(() => {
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
  }, [handleKeyboardDidShow, handleKeyboardDidHide]);

  const onInputFocus = React.useCallback(() => {
    if (keyboardInset > 0) {
      scrollListForKeyboardInset(keyboardInset);
    }
  }, [keyboardInset, scrollListForKeyboardInset]);

  const onChangeText = (text: string) => {
    setTeams(text);
  };

  const renderLink = () => (
    <ContentWrapper row center between customStyle={styles.linkBox}>
      <TextWrapper
        h14
        regular
        numberOfLines={1}
        title={props?.shareInfo?.body}
        style={{ ...styles.text, width: !copied ? "100%" : "90%" }}
      />
      {copied && <Icons.CircularTickIcon height={20} width={20} />}
    </ContentWrapper>
  );

  const renderTeams = () => (
    <ContentWrapper>
      <TextWrapper h12 regular title="Message" />
      <TaskInput
        multiline
        textAlignVertical="top"
        style={[styles.teamsBox, { maxHeight: vh(154) }]}
        // scrollEnabled
        blurOnSubmit={false}
        onChangeText={onChangeText}
        value={teams}
        onFocus={onInputFocus}
      />
    </ContentWrapper>
  );

  const renderOutlook = () => (
    <ContentWrapper>
      <TextWrapper h12 regular title="Subject" />
      <TaskInput
        maxLength={200}
        style={[styles.input]}
        placeholder="Subject"
        scrollEnabled={false}
        textAlignVertical="top"
        value={outlookInfo?.sub}
        onBlur={() => Keyboard.dismiss()}
        onFocus={onInputFocus}
        onChangeText={(t) => handleInputChange("sub", t)}
      />
      <TextWrapper
        style={styles.counter}
        title={`${outlookInfo?.sub?.length}/200`}
      />
      <TextWrapper h12 regular title="Body" />
      <TaskInput
        multiline
        maxLength={2000}
        placeholder="Body"
        
        // scrollEnabled
        // blurOnSubmit={false}
        textAlignVertical="top"
        value={outlookInfo?.body}
        style={[styles.input, styles.bodyInput, { maxHeight: vh(154) }]}
        onFocus={onInputFocus}
        onChangeText={(t) => handleInputChange("body", t)}
      />
      <TextWrapper
        style={styles.counter}
        title={`${outlookInfo.body.length}/2000`}
      />
    </ContentWrapper>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "link":
        return renderLink();
      case "teams":
        return renderTeams();
      case "outlook":
        return renderOutlook();
      default:
        return null;
    }
  };

  const sections = [
    { key: "link", label: "Link", icon: Icons.ShareLinkIcon },
    { key: "teams", label: "Teams", icon: Icons.ShareTeamsIcon },
    { key: "outlook", label: "Outlook", icon: Icons.ShareOutlookIcon },
  ];

  const onCrossPress = () => {
    setActiveSection("link");
    props?.closeSheet?.();
  };

  const onCTApress = async (item: any) => {
    if (activeSection == "link") {
      await logEvent("news_copy_link", {
        news_title: item?.sub,
      });
      setCopied(true);
      Clipboard.setString(props?.shareInfo?.body);
      setTimeout(() => {
        onCrossPress?.();
      }, 800);
    }
    if (activeSection == "teams") {
      await logEvent("news_teams_share", {
        news_title: item?.sub,
      });
      onCrossPress?.();
      openExternalApp({
        app: "teams",
        body: teams,
      });
    }
    if (activeSection == "outlook") {
      await logEvent("news_outlook_share", {
        news_title: item?.sub,
      });
      onCrossPress?.();
      openExternalApp({
        app: "outlook",
        subject: outlookInfo?.sub,
        body: `${props?.shareInfo?.sub}\n${outlookInfo?.body}`,
        to: "",
      });
    }
  };

  const buttonDisabled = () => {
    if (activeSection == "link") {
      return true;
    }
    if (activeSection == "teams") {
      return teams?.length > 0;
    }
    if (activeSection == "outlook") {
      return outlookInfo?.sub?.length > 0 && outlookInfo?.body?.length > 0;
    }
  };

  const renderitem = (item: { key: string; label: string; icon: any }) => {
    const isActive = activeSection === item.key;
    return (
      <CustomButton
        key={item.key}
        buttonDisabled={false}
        icon={item?.icon ?? ""}
        title={item?.label ?? "-"}
        onButtonPress={() => {
          setActiveSection(item.key as SectionType);
        }}
        iconNtextContainerStyle={[
          styles.tabButton,
          {
            borderColor: isActive ? colors.green_005151 : "#0000001A",
          },
        ]}
      />
    );
  };

  const TaskInput = Platform.OS === "ios" ? BottomSheetTextInput : TextInput;

  const renderItem = () => (
    <ContentWrapper
      customStyle={[
        styles.container,
        activeSection === "teams" && keyboardInset > 0 && { height: 500 },
      ]}
    >
      {loader ? (
        <ActivityIndicator size={"large"} style={StyleSheet.absoluteFill} />
      ) : (
        <React.Fragment>
          <ContentWrapper row between center customStyle={styles.header}>
            <TextWrapper h18 semibold title="Share news" />
            <CustomButton
              buttonDisabled={false}
              icon={Icons.crossIcon}
              onButtonPress={onCrossPress}
            />
          </ContentWrapper>
          <ContentWrapper row between customStyle={styles.tabs}>
            {sections.map(renderitem)}
          </ContentWrapper>
          {renderContent()}
          <CustomButton
            title={ctaText()}
            onButtonPress={() => onCTApress(props?.shareInfo)}
            customTextStyle={styles.ctaText}
            buttonDisabled={!buttonDisabled()}
            containerStyle={{
              ...styles.cta,
              backgroundColor: !buttonDisabled()
                ? colors.grey_757575
                : colors.green_005151,
            }}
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
      renderItem={renderItem}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
      // contentContainerStyle={{
      //   paddingBottom:
      //     keyboardInset > 0 && activeSection === "teams" ? vh(12) : vh(40),
      // }}
    />
  );
};
