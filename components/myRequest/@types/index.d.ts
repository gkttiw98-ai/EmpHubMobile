interface MyRequestProps {
  data: any;
  errMsg?: string;
  needButton?: boolean;
  goToServiceNow?: () => void;
  onSeeAllButtonPress?: () => void;
  onItemPress?: (item: any) => void;
  onViewBtnPress?: (item: {}) => void;
  refresh?: boolean;
  onRefresh?: () => void;
}
