interface FeaturedNewsProps {
  shareOption?: (payload: { title: string; webUrl: string }) => void;
  needSlidingAnimation?: boolean;
}

interface ApiItems {}

interface Items {
  item: ApiItem;
  index: number;
}
