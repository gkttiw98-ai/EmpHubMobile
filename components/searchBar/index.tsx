import React, { useState } from "react";
import { TextInput, TouchableOpacity, View, Text } from "react-native";
import ContentWrapper from "../contentWrapper";
import styles from "./styles";
import { Icons } from "../../assets";
import { SearchBarProps } from "./@types";

const dropdownItems = ["SharePoint", "People Assist", "Community"];

export const SearchBar = ({
  value,
  onChangeText,
  placeholder = "Search news, sites, or events",
  containerStyle,
  inputStyle,
}: SearchBarProps) => {
  const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("SharePoint");

  return (
    <View style={{ position: "relative" }}>
      <ContentWrapper
        row
        center
        customStyle={[styles.container, containerStyle]}
      >
        <Icons.SearchIcon width={18} height={18} />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#8A8A8A"
          style={[styles.input, inputStyle, { flex: 1 }]}
        />

        {/* Dropdown trigger button */}
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => setOpen(!open)}
        >
          <Text style={styles.dropdownText}>{selectedValue}</Text>
           <Icons.DropDown width={16} height={16} /> 
        </TouchableOpacity>
      </ContentWrapper>

      {/* Dropdown content */}
      {open && (
        <View style={styles.dropdownList}>
          {dropdownItems.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.dropdownItem}
              onPress={() => {
                setSelectedValue(item);
                setOpen(false);
              }}
            >
              <Text style={styles.dropdownItemText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};
