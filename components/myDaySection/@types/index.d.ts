interface MyDayProps {
  activeTab: number;
  forceCall: boolean;
  addTask: () => void;
  lowerBtnTitle: string;
  getCount: (item) => void;
  dropdownBtnPress: () => void;
  onSeeAllButtonPress: () => void;
  categoryItem: { keyword: string; ids: string; name: string };
}
