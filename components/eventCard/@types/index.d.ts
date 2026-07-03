import { StyleProp, ViewStyle } from "react-native";
import { NavigationProp } from "@react-navigation/native";

interface Workspace {
  Url?: string;
}

interface EventItem {
  eventLink?: string;
  Workspace?: Workspace;
  addedToCalendar?: boolean;
  SiteName?: string;
  LinkTitle?: string;
  Location?: string;
  fAllDayEvent?: boolean;
  EventDate?: any;
  EndDate?: any;
}

interface RenderProps {
  ItemContainerStyle?: StyleProp<ViewStyle>;
}

interface EventCardProps {
  index: number;
  item: EventItem;
  data: EventItem[];
  loader?: boolean;
  renderprops?: RenderProps;
  dataLength?: boolean | number;
  navigation: NavigationProp<any>;
  addUpcomingEvents?: (item: EventItem | any) => item;
}
