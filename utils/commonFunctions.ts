import moment from "moment";
import { EventItem } from "../components/eventCard/@types";
import { Alert, Linking, Platform, Share } from "react-native";

const apMonths: Record<string, string> = {
  January: "Jan.",
  February: "Feb.",
  March: "March",
  April: "April",
  May: "May",
  June: "June",
  July: "July",
  August: "Aug.",
  September: "Sept.",
  October: "Oct.",
  November: "Nov.",
  December: "Dec.",
};

const apFormat = (date: string | unknown | any) => {
  if (date?.length == 0) return "N/A";

  const managedDate = moment(date);
  const monthName = managedDate.format("MMMM");
  const apMonth = apMonths[monthName];

  return `${apMonth} ${managedDate.format("D")}`;
};

type AppType = "teams" | "outlook";

const APP_CONFIG = {
  teams: {
    scheme: "msteams://",
    iosStore: "https://apps.apple.com/app/microsoft-teams/id1113153706",
    androidStore:
      "https://play.google.com/store/apps/details?id=com.microsoft.teams",
  },
  outlook: {
    scheme: "ms-outlook://",
    iosStore: "https://apps.apple.com/app/microsoft-outlook/id951937596",
    androidStore:
      "https://play.google.com/store/apps/details?id=com.microsoft.office.outlook",
  },
};

const openExternalApp = ({
  app,
  subject = "",
  body = "",
  to = "",
}: {
  app: AppType;
  subject?: string;
  body?: string;
  to?: string;
}) => {
  if (app === "outlook") {
    Linking.canOpenURL(APP_CONFIG.outlook.scheme)
      .then((res) => {
        if (res) {
          Linking.openURL(
            Platform.OS === "ios"
              ? `ms-outlook://compose?to=${to}&subject=${encodeURIComponent(
                  subject,
                )}&body=${encodeURIComponent(body)}`
              : `mailto:${""}?subject=${subject}&body=${body}`,
          );
        } else {
          Linking.openURL(
            APP_CONFIG.outlook[
              Platform.OS == "ios" ? "iosStore" : "androidStore"
            ],
          );
        }
      })
      .catch(() => {})
      .finally(() => {});
  } else {
    if (Platform.OS !== "ios") {
      Linking.canOpenURL(APP_CONFIG.teams.scheme)
        .then((res) => {
          if (res) {
            // Linking.openURL(`${APP_CONFIG.teams.scheme}`);
            Share.share({ message: body });
          } else {
            Linking.openURL(
              APP_CONFIG.outlook[
                Platform.OS == "ios" ? "iosStore" : "androidStore"
              ],
            );
          }
        })
        .catch(() => {})
        .finally(() => {});
    } else {
      Share.share({ message: body });
    }
  }
};

const startEndDate = ({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}) => {
  const start = moment(startDate);
  const end = moment(endDate);

  const formatTime = (d: moment.Moment) =>
    d.format("h:mm a").replace("am", "a.m.").replace("pm", "p.m.");

  const isSameDay = start.isSame(end, "day");

  if (isSameDay) {
    return `${apFormat(startDate)} ${formatTime(start)} - ${formatTime(end)}`;
  }

  return `${apFormat(startDate)} - ${apFormat(endDate)}`;
};

export const getStandardDateFormat = (date: string) => {
  const d = moment(date).local();
  const month = apMonths[d.format("MMMM")];
  const day = d.date();
  return `${month} ${day}`;
};

const pastDate = (date: string) => {
  const now = moment();
  const then = moment(date);
  const diffMinutes = now.diff(then, "minutes");
  if (diffMinutes < 0) {
    return getStandardDateFormat(date);
  }
  if (diffMinutes < 60) {
    return "Just Now";
  }
  const diffHours = now.diff(then, "hours");
  if (diffHours <= 24) {
    return `${diffHours} hour(s) ago`;
  }
  return getStandardDateFormat(date);
};

const dateFromatSelection = (item: EventItem) => {
  if (item?.fAllDayEvent) {
    return "All day";
  }
  return startEndDate({
    startDate: item?.EventDate,
    endDate: item?.EndDate,
  });
};

const formatDate = (dateString: string) => {
  return moment(dateString, "YYYY-MM-DD HH:mm:ss").format(
    "[Updated on] DD MMM, hh:mm A",
  );
};

const CONFIG_APPROVAL = (item: {
  assigned_to: string;
  category: string;
  assignment_group: string;
  due_date: string;
  approval_updated_on: string;
  task_created_by: string;
  approval_due_date: string;
}): any => {
  console.log("itemsindie", item);
  return {
    "My requests": {
      left: [
        { label: "Assigned to", value: item?.assigned_to || "-" },
        { label: "Category", value: item?.category || "-" },
      ],
      right: [
        { label: "Assignment Group", value: item?.assignment_group || "-" },
        {
          label: "Due Date",
          value: apFormat(item?.due_date ?? item?.approval_updated_on),
        },
      ],
    },
    Approvals: {
      left: [{ label: "Created by", value: item?.task_created_by || "-" }],
      right: [
        {
          label: "Due Date",
          value: apFormat(item?.approval_due_date) || "N/A",
        },
      ],
    },
  };
};

const openLink = async (meetingUrl: string) => {
  try {
    const supported = await Linking.canOpenURL(meetingUrl);

    if (supported) {
      await Linking.openURL(meetingUrl);
    } else {
    }
  } catch (err) {}
};

const getUpcomingMeetings = (data) => {
  const today = moment().startOf("day");

  let workingDays = 0;
  let lastDay = moment(today);

  while (workingDays < 5) {
    lastDay.add(1, "day");
    const day = lastDay.day();

    if (day !== 0 && day !== 6) {
      workingDays++;
    }
  }

  const result = data
    .filter((item) => {
      const endDate = moment(item.end);
      const day = endDate.day();

      return (
        day !== 0 &&
        day !== 6 &&
        endDate.isSameOrAfter(today) &&
        endDate.isSameOrBefore(lastDay.clone().endOf("day"))
      );
    })
    .sort((a, b) => moment(a.end) - moment(b.end))
    .slice(0, 10);

  return result;
};

export {
  openLink,
  pastDate,
  apFormat,
  formatDate,
  startEndDate,
  openExternalApp,
  CONFIG_APPROVAL,
  dateFromatSelection,
  getUpcomingMeetings,
};
