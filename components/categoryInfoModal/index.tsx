import React from "react";
import { Pressable } from "react-native";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import styles from "./styles";
import { Icons } from "../../assets";
import { TextWrapper } from "../textWrapper";
import ContentWrapper from "../contentWrapper";
import type { CategoryInfoModalProps, StoredEventCategory } from "./@type";

export const CategoryInfoModal = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryInfoModalProps) => {
  
  const isCategorySelected = (category: StoredEventCategory) =>
    category.active ||
    category.name.toLowerCase() === (selectedCategory || "").toLowerCase();

  const renderCategoryItem = ({
    item,
    index,
  }: {
    item: StoredEventCategory;
    index: number;
  }) => {
    const selected = isCategorySelected(item);
    const nextItem = categories[index + 1];
    const showSeparatorBelow =
      !selected && (!nextItem || !isCategorySelected(nextItem));

    return (
      <Pressable
        onPress={() => onSelectCategory(item.name)}
        style={({ pressed }) => [
          styles.row,
          selected && styles.rowSelected,
          showSeparatorBelow && styles.rowSeparator,
          pressed && !selected && styles.rowPressed,
        ]}
      >
        <TextWrapper
          h14
          title={item.name}
          regular={!selected}
          semibold={selected}
          numberOfLines={1}
          style={[styles.rowLabel, selected && styles.rowLabelSelected]}
        />
        {selected && <Icons.WhiteTickIcon style={styles.checkIcon} />}
      </Pressable>
    );
  };

  const keyExtractor = (item: StoredEventCategory, index: number) =>
    `${item.name}-${index}`;

  return (
    <ContentWrapper customStyle={styles.sheetRoot}>
      <TextWrapper h16 semibold title="Category" style={styles.title} />
      <BottomSheetFlatList
        data={categories}
        style={styles.scroll}
        keyExtractor={keyExtractor}
        renderItem={renderCategoryItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      />
    </ContentWrapper>
  );
};
