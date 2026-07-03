import { ViewStyle } from "react-native";

interface Item {
  tag: string;
  name: string;
  date: string;
  title: string;
  imageUrl: string;
  imageProxyUrl: string;
  likesCount: string | number;
  commentCount: string | number;
}

interface LatestSubNewsProps {
  item?: Item;
  index?: number;
  renderIconArr?: any;
  boxStyle?: ViewStyle;
  onNewsPress?: () => void;
  onSharePress?: () => void;
  onLikePress?: () => void;
  onCommentsPress?: () => void;
}
