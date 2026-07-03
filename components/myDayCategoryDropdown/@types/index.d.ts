interface MyDayDropdownProps {
  currItemIdx: number | null;
  onTaskPress: (item: { name: string; keyword: string; index: number }) => void;
}
