import styles from "./styles";
import { Icons } from "../../assets";
import React, { useEffect } from "react";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { ActivityIndicator } from "react-native";

export const MyDayCategoryDropdown = (props: MyDayDropdownProps) => {
  const filter = props?.data;
  const [loader, setLoader] = React.useState(true);

  useEffect(() => {
    if (props?.data) {
      setLoader(false);
    }
  }, [props?.data]);

  const renderItem = (
    item: { displayName: string; listType: string; id: string },
    index: number,
  ) => {
    const selected = index === props?.currItemIdx;
    const nextSelected = index + 1 === props?.currItemIdx;
    const showSeparatorBelow = !selected && !nextSelected;

    return (
      <ContentWrapper
        row
        center
        between
        isDisabled={false}
        onPress={() => {
          props?.onTaskPress({
            name: item?.displayName,
            keyword: item?.listType?.length
              ? `/type/${item?.listType}/tasks`
              : `/${item?.id}/tasks`,
            index: index,
            id: item?.id,
          });
        }}
        customStyle={[
          styles.row,
          selected ? styles.rowSelected : styles.rowUnselected,
          showSeparatorBelow && styles.rowSeparator,
        ]}
      >
        <TextWrapper
          h14
          regular={!selected}
          semibold={selected}
          title={item?.displayName}
          style={[
            styles.rowLabel,
            selected ? styles.rowLabelSelected : styles.rowLabelUnselected,
          ]}
        />
        {selected && <Icons.WhiteTickIcon />}
      </ContentWrapper>
    );
  };

  return (
    <ContentWrapper customStyle={styles.container}>
      <ContentWrapper customStyle={{ flex: 1 }}>
        {loader ? (
          <ActivityIndicator size={"small"} style={{ height: 200 }} />
        ) : (
          <React.Fragment>
            <TextWrapper
              h16
              semibold
              title={"List options"}
              style={{ marginBottom: 20, marginTop: 14 }}
            />
            {filter?.map(renderItem)}
          </React.Fragment>
        )}
      </ContentWrapper>
    </ContentWrapper>
  );
};
