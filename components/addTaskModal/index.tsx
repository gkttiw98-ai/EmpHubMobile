import React from "react";
import styles from "./styles";
import { Icons } from "../../assets";
import colors from "../../constant/colors";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { CustomButton } from "../customButton";
import { endpoints } from "../../api/endpoints";
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Platform,
  StyleSheet,
  TextInput,
} from "react-native";
import { getApiCall, postApiCall } from "../../api/authRequest";
import Toast from "react-native-toast-message";
import {
  BottomSheetFlatList,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { vh } from "../../constant/dimensions";

export const AddTaskModal = (props: AddTaskProps) => {
  const taskDescHeightRef = React.useRef(0);
  const [filter, setFilter] = React.useState([]);
  const [loader, setLoader] = React.useState(false);
  const [taskDesc, setTaskDesc] = React.useState("");
  const [visible, setVisible] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [listLoader, setListLoader] = React.useState(true);
  const listRef =
    React.useRef<React.ComponentRef<typeof BottomSheetFlatList>>(null);
  const [keyboardInset, setKeyboardInset] = React.useState(0);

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
      console.log("scroll to offset 0");
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    }
  };

  const onTaskDescContentSizeChange = (e: any) => {
    taskDescHeightRef.current = e?.nativeEvent?.contentSize?.height || 0;
    scrollListForKeyboardInset(keyboardInset + taskDescHeightRef.current);
  };

  React.useEffect(() => {
    scrollListForKeyboardInset(keyboardInset + taskDescHeightRef.current);
  }, [keyboardInset]);

  React.useEffect(() => {
    return subscribeKeyboardInsetListeners();
  }, []);

  const onTaskDescChange = (desc: string) => {
    setTaskDesc(desc);
  };

  const createTask = () => {
    console.log(
      "propsinsideaddtaskmodal",
      `${endpoints.todoList}/${selected?.id}/task`,
    );
    setLoader(true);
    postApiCall(`${endpoints.todoList}/${selected?.id}/task`, {
      title: taskDesc,
      dueDateTime: selected?.dueDateTime,
    })
      .then(
        (response) => {
          console.log("response while creating addtask", response);
          props?.forceCall?.();
          setTimeout(() => {
            Toast.show({
              type: "success",
              text1: "Task created successfully.",
              position: "bottom",
            });
          }, 500);
        },
        (error) => {
          console.log("error while creating addtask", error);
          setTimeout(() => {
            Toast.show({
              type: "error",
              text1: "Something went wrong.",
              position: "bottom",
            });
          }, 500);
        },
      )
      .finally(() => {
        setTaskDesc("");
        setLoader(false);
        Keyboard?.dismiss?.();
        props?.closeAddSheet?.();
      });
  };

  const openTaskSheet = () => {
    setVisible((prev) => !prev);
  };

  const selectedOption = (item) => {
    setSelected(item);
    openTaskSheet();
  };

  const renderItem = ({ item, index }) => (
    <ContentWrapper
      row
      center
      between
      customStyle={{
        paddingHorizontal: 12,
        backgroundColor:
          selected?.displayName?.toLowerCase() ==
          item?.displayName?.toLowerCase()
            ? colors.green_0051511A
            : colors.white_FFFFFF,
      }}
      isDisabled={false}
      onPress={() => selectedOption(item)}
    >
      <TextWrapper
        h14
        regular={
          selected?.displayName?.toLowerCase() !==
          item?.displayName?.toLowerCase()
        }
        semibold={
          selected?.displayName?.toLowerCase() ==
          item?.displayName?.toLowerCase()
        }
        title={item?.displayName}
        style={{
          marginVertical: 10,
          color:
            selected?.displayName?.toLowerCase() ==
            item?.displayName?.toLowerCase()
              ? colors.green_005151
              : colors.black_212121,
        }}
      />
      {/* <Icons.WhiteTickIcon /> */}
    </ContentWrapper>
  );

  const fetchFilter = () => {
    getApiCall(endpoints.filter)
      .then((response) => {
        let data = Array.isArray(response?.data) ? [...response?.data] : [];

        const index = data.findIndex(
          (item) => item?.displayName?.toLowerCase() === "tasks",
        );
        if (index > 0) {
          const [item] = data?.splice(index, 1);
          data?.unshift(item);
        }
        setFilter(
          data?.filter(
            (item, index) =>
              item?.displayName?.replace(/\s+/g, "")?.toLowerCase() !==
              "flaggedemails",
          ) as any,
        );
        console.log("response inside the apis of todo", data);
      })
      .catch((error) => {
        console.log("error inside the apis", error);
      })
      .finally(() => {
        setListLoader(false);
      });
  };

  React.useEffect(() => {
    fetchFilter();
  }, []);

  console.log("selectedselectedselected", selected);
  const TaskInput = Platform.OS === "ios" ? BottomSheetTextInput : TextInput;

  const parentRenderItem = () => (
    <ContentWrapper customStyle={styles.mainContainer}>
      <ContentWrapper row center between customStyle={{ marginBottom: 20 }}>
        <TextWrapper h16 semibold title={"Add task"} />
        <CustomButton
          title="Add"
          loader={loader}
          onButtonPress={createTask}
          customTextStyle={styles.addTextStyle}
          buttonDisabled={taskDesc?.length == 0 || selected == null}
          containerStyle={[
            styles.addButtonStyle,
            (!(taskDesc?.length > 0) || selected == null) && {
              backgroundColor: colors.grey_757575,
            },
          ]}
        />
      </ContentWrapper>
      <ContentWrapper
        row
        center
        between
        isDisabled={false}
        onPress={openTaskSheet}
        customStyle={styles.taskDropdownStyle}
      >
        {listLoader ? (
          <ActivityIndicator size={"small"} />
        ) : (
          <TextWrapper
            h14
            semibold
            title={selected ? selected?.displayName : "Select list"}
          />
        )}
        <Icons.CircularForwardIcon
          style={{
            transform: [{ rotate: visible ? "270deg" : "90deg" }],
          }}
        />
      </ContentWrapper>
      <ContentWrapper customStyle={{ marginTop: 20 }}>
        <TextWrapper
          h12
          regular
          title={"Task"}
          style={{ color: colors.black_212121 }}
        />
        <TaskInput
          multiline
          scrollEnabled
          value={taskDesc}
          placeholder="Task"
          textAlignVertical="top"
          onChangeText={onTaskDescChange}
          style={styles.textInputContainer}
          onContentSizeChange={onTaskDescContentSizeChange}
        />
      </ContentWrapper>
      {visible && (
        <ContentWrapper
          customStyle={[styles.dropdownStyle, { borderRadius: 10 }]}
        >
          <FlatList
            data={filter}
            renderItem={renderItem}
            style={{ borderRadius: 10 }}
            keyExtractor={(item) => item.value}
          />
        </ContentWrapper>
      )}
    </ContentWrapper>
  );

  return (
    <BottomSheetFlatList
      data={[0]}
      ref={listRef}
      showsVerticalScrollIndicator
      renderItem={parentRenderItem}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
      keyExtractor={(item) => `${item}`}
    />
  );
};
