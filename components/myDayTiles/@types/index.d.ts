interface MyDayTilesProps {
  item: any;
  index: number;
  currIdx: number;
  activeTab: number;
  data?: any;
  itemBoxLoader: boolean;
  onRadioPress: (item) => void;
  activeTopTab: string | number;
  handleJoinPress: (item) => void;
}
