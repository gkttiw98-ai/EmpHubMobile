import React from "react";
import { FlatList, TouchableOpacity, Text, View } from "react-native";
import styles from "./styles";
import ContentWrapper from "../contentWrapper";

export interface PopularSearchesProps {
  items: string[];
  onPress?: (value: string) => void;
}

const PopularSearches: React.FC<PopularSearchesProps> = ({ items, onPress }) => {
  return (
    <ContentWrapper customStyle={styles.container}>
      <Text style={styles.title}>Popular Searches</Text>
      <FlatList
        horizontal
        data={items}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.pill} onPress={() => {}}>
            <Text style={styles.pillText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </ContentWrapper>
  );
};

export default PopularSearches;
