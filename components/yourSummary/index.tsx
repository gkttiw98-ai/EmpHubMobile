import React from "react";
import moment from "moment";
import { styles } from "./style";
import { Text } from "react-native";
import { TextWrapper } from "../textWrapper";
import { items } from "../../utils/localData";
import ContentWrapper from "../contentWrapper";
import { endpoints } from "../../api/endpoints";
import type { FeatureSummaryItem } from "./@type";
import { vh, vw } from "../../constant/dimensions";
import { getApiCall } from "../../api/authRequest";
import RollingNumbers from "react-native-animated-rolling-numbers";
import { useIsFocused, useNavigation } from "@react-navigation/native";

export const YourSummary = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const [task, setTask] = React.useState({});
  const [data, setData] = React.useState([]);

  const renderItem = (
    { id, label, count, icon: IconComponent }: FeatureSummaryItem,
    index: number,
  ) => {
    const displayValue = count && count > 99 ? 100 : count ?? 0;
    const showLeadingZero = displayValue < 10;

    console.log("index", index);

    const displayComingSoon = () => {
      switch (index) {
        case 0:
          return (
            <RollingNumbers value={displayValue} textStyle={styles.count} />
          );
        case 1:
          return (
            <RollingNumbers value={displayValue} textStyle={styles.count} />
          );
        case 2:
          return (
            <RollingNumbers value={displayValue} textStyle={styles.count} />
          );
        case 3:
          return (
            <RollingNumbers value={displayValue} textStyle={styles.count} />
          );
        default:
          return null;
      }
    };

    const deciedOnPress = () => {
      if (index === 0) {
        navigation?.navigate("My day", { calendar: true, tasks: false });
      } else if (index === 1) {
        navigation?.navigate("Requests", { requests: false, approval: true });
      } else if (index === 2) {
        navigation?.navigate("Requests", { requests: true, approval: false });
      } else {
        navigation?.navigate("My day", { calendar: false, tasks: true, task });
      }
    };

    return (
      <ContentWrapper
        key={id ?? index}
        isDisabled={false}
        onPress={deciedOnPress}
        customStyle={styles.card}
      >
        <ContentWrapper
          row
          center
          between
          customStyle={styles.iconAndCountWrapper}
        >
          <ContentWrapper row center>
            {index === 2 &&
              index === 3 &&
              showLeadingZero &&
              displayValue !== 0 &&
              displayValue <= 9 && <Text style={styles.count}>0</Text>}
            {displayComingSoon()}
            {count && count > 99 && <Text style={styles.count}>+</Text>}
          </ContentWrapper>

          <ContentWrapper center customStyle={styles.iconWrapper}>
            {IconComponent && <IconComponent width={vw(24)} height={vh(24)} />}
          </ContentWrapper>
        </ContentWrapper>

        <ContentWrapper customStyle={styles.labelWrapper}>
          <TextWrapper
            h14
            regular
            numberOfLines={1}
            style={styles.label}
            title={label ?? "NA"}
          />
        </ContentWrapper>
      </ContentWrapper>
    );
  };

  const getEndDate = () => {
    const start = moment(startDate).utc();
    let end = start.clone();
    let count = 0;

    while (count < 5) {
      end = end.add(1, "day");

      const day = end.day();
      if (day !== 0 && day !== 6) {
        count++;
      }
    }

    return end;
  };

  const startDate = moment().utc().toISOString();
  const endDate = getEndDate().toISOString();

  const fetchDashboardData = async (task: {}) => {
    console.log(
      "startdate",
      `${endpoints.myCalendar}?startDate=${startDate}&endDate=${endDate}`,
    );
    const apiCalls = [
      getApiCall(
        task?.keyword?.length
          ? `${endpoints.todoList}${task?.keyword}`
          : endpoints.todoList,
      ),
      getApiCall(
        `${endpoints.myCalendar}?startDate=${startDate}&endDate=${endDate}`,
      ),
      getApiCall(endpoints.myRequest),
      getApiCall(endpoints.approval),
    ];
    try {
      const results = await Promise.allSettled(apiCalls);
      const obj = {
        list:
          results[0].status === "fulfilled" ? results[0]?.value?.data : null,
        myCalendar:
          results[1].status === "fulfilled" ? results[1]?.value?.data : null,
        myRequest:
          results[2].status === "fulfilled" ? results[2]?.value?.data : null,
        approval:
          results[3].status === "fulfilled" ? results[3]?.value?.data : null,
      };
      const arr = items?.map((ele, idx) => {
        switch (ele?.id) {
          case "1":
            return {
              ...ele,
              count: obj?.myCalendar?.filter((item: any) =>
                moment().isBetween(
                  moment(item.start),
                  moment(item.end),
                  "day",
                  "[]",
                ),
              )?.length,
            };
          case "2":
            return { ...ele, count: obj?.approval?.length };
          case "3":
            return { ...ele, count: obj?.myRequest?.length };
          case "4":
            return { ...ele, count: obj?.list?.incompletedCount };
        }
      });
      setData(arr);
      console.log("response insdie the pormise.allsettled", results, obj);
    } catch (error) {
      console.log("error inside promise.allSettled", error);
    }
  };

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
        setTask({
          name: data?.[0]?.displayName,
          keyword: data?.[0]?.listType?.length
            ? `/type/${data?.[0]?.listType}/tasks`
            : `/${data?.[0]?.id}/tasks`,
          ids: data?.[0]?.id,
        });
        fetchDashboardData({
          name: data?.[0]?.displayName,
          keyword: data?.[0]?.listType?.length
            ? `/type/${data?.[0]?.listType}/tasks`
            : `/${data?.[0]?.id}/tasks`,
          ids: data?.[0]?.id,
        });
      })
      .catch((error) => {
        console.log("error inside the apis", error);
      })
      .finally(() => {});
  };

  console.log("arr", data);

  React.useEffect(() => {
    fetchFilter();
  }, [isFocused]);

  return (
    <ContentWrapper customStyle={styles.container}>
      <ContentWrapper customStyle={styles.grid} wrap>
        {(data ?? [])?.map(renderItem)}
      </ContentWrapper>
    </ContentWrapper>
  );
};
