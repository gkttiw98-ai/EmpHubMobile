export type StoredEventCategory = {
  name: string;
  active: boolean;
};

export type CategoryInfoModalProps = {
  categories: StoredEventCategory[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};
