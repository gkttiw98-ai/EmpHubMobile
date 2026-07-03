import React from "react";
import moment from "moment";
import styles from "./styles";
import { CategoryTagProps } from "./@types";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import { ActivityIndicator } from "react-native";

type Props = CategoryTagProps & {
  startTime: string;
};

export const TimerTag = (props: Props) => {
  const formatTime = (hours, minutes) => {
    const parts = [];
    if (hours > 0) {
      parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
    }
    if (minutes > 0) {
      parts.push(`${minutes}${minutes === 1 ? " min" : " mins"}`);
    }
    if (parts.length === 0) {
      return "now";
    }

    return `in ${parts.join(" ")}`;
  };

  const getTimeUntilMeeting = () => {
    const targetTime = moment.utc(props?.time);
    const now = moment.utc();
    const diff = targetTime.diff(now);

    if (diff <= 0) return false;

    const duration = moment.duration(diff);
    const hours = Math.floor(duration.asHours());
    const minutes = duration.minutes();

    return formatTime(hours, minutes);
  };

  return (
    <React.Fragment>
      {getTimeUntilMeeting() && (
        <ContentWrapper
          center
          justifyCenter
          alignSelfStart={!props?.restrictFlexStart}
          customStyle={[styles.container, props?.customTagStyle]}
        >
          {props?.time?.length ? (
            <TextWrapper
              h13
              numberOfLines={1}
              title={getTimeUntilMeeting()}
              style={[styles.titleStyle, props.titleStyle]}
            />
          ) : (
            <ActivityIndicator size={"small"} />
          )}
        </ContentWrapper>
      )}
    </React.Fragment>
  );
};
