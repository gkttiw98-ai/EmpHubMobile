import React from "react";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import type { BottomSheetModal } from "@gorhom/bottom-sheet";
import { Animated } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { StoredEventCategory } from "./@type";
import { BottomSheetManager } from "../../utils/bottomSheetManager";

const EVENTS_CATEGORIES_STORAGE_KEY = "events_categories";

export const useEventContainer = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation<any>();
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const [categories, setCategories] = React.useState<StoredEventCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [isCategorySheetOpen, setIsCategorySheetOpen] = React.useState(false);
  const iconRotate = React.useRef(new Animated.Value(0)).current;

  async function loadEventCategoriesFromStorage(): Promise<void> {
    let list: StoredEventCategory[] = [];
    try {
      const raw = await AsyncStorage.getItem(EVENTS_CATEGORIES_STORAGE_KEY);
      if (!raw) {
        list = [{ name: "All", active: true }];
      } else {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          list = parsed.map((item: unknown) => ({
            name: String((item as StoredEventCategory)?.name ?? ""),
            active: Boolean((item as StoredEventCategory)?.active),
          }));
        }
      }
    } catch {
      list = [];
    }
    setCategories(list);
    const active = list.find((i) => i.active);
    if (active?.name) {
      setSelectedCategory(active.name);
    }
  }

  React.useEffect(() => {
    loadEventCategoriesFromStorage();
  }, [isFocused]);

  const onGoBack = () => {
    navigation.goBack();
  };

  const navigatingTo = () => {
    navigation.navigate("PopularSearches");
  };

  const openCategorySheet = () => {
    bottomSheetRef.current?.present();
    BottomSheetManager.open(bottomSheetRef.current);
  };

  const closeCategorySheet = () => {
    bottomSheetRef.current?.close();
    BottomSheetManager.currentSheet = null;
  };

  const onSelectCategory = async (category: string) => {
    setSelectedCategory(category);
    closeCategorySheet();
    setCategories((prev) => {
      const next = prev.map((i) => ({
        ...i,
        active: i.name === category,
      }));
      void AsyncStorage.setItem(
        EVENTS_CATEGORIES_STORAGE_KEY,
        JSON.stringify(next),
      );
      return next;
    });
  };

  const onDismiss = () => {
    setIsCategorySheetOpen(false);
  };

  React.useEffect(() => {
    Animated.timing(iconRotate, {
      toValue: isCategorySheetOpen ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [iconRotate, isCategorySheetOpen]);

  const onCategoryButtonPress = React.useCallback(() => {
    if (isCategorySheetOpen) {
      closeCategorySheet();
      setIsCategorySheetOpen(false);
      return;
    }
    openCategorySheet();
    setIsCategorySheetOpen(true);
  }, [closeCategorySheet, isCategorySheetOpen, openCategorySheet]);

  return {
    onGoBack,
    onDismiss,
    iconRotate,
    navigatingTo,
    bottomSheetRef,
    onSelectCategory,
    selectedCategory,
    categories,
    openCategorySheet,
    closeCategorySheet,
    onCategoryButtonPress,
  };
};
