import React from "react";
import styles from "./style";
import { Icons } from "../../assets";
import { usePopularSearches } from "./container";
import { TouchableRipple } from "react-native-paper";
import ShimmerLoader from "../../components/shimmer";
import { TextWrapper } from "../../components/textWrapper";
import ContentWrapper from "../../components/contentWrapper";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Text,
  Animated,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { vh } from "../../constant/dimensions";

const DROPDOWN_ITEMS: string[] = ["SharePoint", "Community", "People assist"];

const SEARCH_PLACEHOLDER = "Search news, sites, or events";

const PopularSearches = () => {
  const {
    goBack,
    rotation,
    pressAnim,
    searchText,
    setSearchText,
    searchKeyword,
    onSearchPress,
    pushNavigation,
    selectedSource,
    searchInputRef,
    toggleDropdown,
    isDropdownOpen,
    popularSearches,
    isSearchFocused,
    dropdownOpacity,
    dropdownTranslateY,
    handleSelectSource,
    setIsSearchFocused,
    isPopularSearchesLoading,
  } = usePopularSearches();

  const renderPopularSearchChip = (item: string | undefined, index: number) =>
    item ? (
      <ContentWrapper
        isDisabled={false}
        onPress={() => pushNavigation(item?.toLowerCase())}
        key={index}
        customStyle={styles.chip}
      >
        <TextWrapper
          h14
          regular
          numberOfLines={1}
          style={styles.chipText}
          title={item?.toLowerCase() ?? "N/A"}
        />
      </ContentWrapper>
    ) : null;

  const renderDropdownItem = (item: string, index: number) =>
    item && (
      <ContentWrapper
        key={index}
        isDisabled={false}
        onPress={() => handleSelectSource(item)}
        customStyle={styles.dropdownItem}
      >
        <TextWrapper
          h12
          regular
          title={item ?? "N/A"}
          style={styles.dropdownItemText}
        />
      </ContentWrapper>
    );

  const renderPopularSearchShimmerChip = (index: number) => (
    <ContentWrapper
      key={`chip-shimmer-${index}`}
      customStyle={styles.shimmerChip}
    >
      <ShimmerLoader width={96} height={34} borderRadius={6} />
    </ContentWrapper>
  );

  return (
    <ContentWrapper
      needNotchInset
      needLinearGradientView
      customStyle={styles.safeArea}
    >
      <ContentWrapper customStyle={styles.container}>
        <ContentWrapper row center customStyle={styles.header}>
          <Animated.View
            style={{
              opacity: pressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0.6],
              }),
              transform: [
                {
                  translateY: pressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 2],
                  }),
                },
              ],
            }}
          >
            <TouchableRipple
              borderless
              onPress={goBack}
              style={styles.backButton}
              rippleColor="rgba(0, 0, 0, 0.12)"
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Icons.BackButtonIcon />
            </TouchableRipple>
          </Animated.View>

          <ContentWrapper customStyle={styles.searchWrapper}>
            <ContentWrapper customStyle={styles.searchWrapperContent}>
              <ContentWrapper row center customStyle={styles.searchBox}>
                <ContentWrapper
                  row
                  center
                  isDisabled={false}
                  onPress={toggleDropdown}
                  customStyle={styles.dropdownButton}
                >
                  <TextWrapper
                    h12
                    regular
                    title={selectedSource}
                    style={styles.dropdownText}
                  />

                  <Animated.View
                    style={{
                      transform: [
                        {
                          rotate: rotation.interpolate({
                            inputRange: [0, 1],
                            outputRange: ["0deg", "180deg"],
                          }),
                        },
                      ],
                    }}
                  >
                    <Icons.DropDownIcon />
                  </Animated.View>
                </ContentWrapper>

                <ContentWrapper customStyle={styles.searchInputContainer}>
                  {!searchText ? (
                    <ContentWrapper
                      customStyle={styles.searchPlaceholderOverlayWrap}
                      pointerEvents="none"
                    >
                      <Text
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        style={[
                          styles.searchPlaceholderText,
                          isSearchFocused && styles.searchPlaceholderTextActive,
                        ]}
                      >
                        {SEARCH_PLACEHOLDER}
                      </Text>
                    </ContentWrapper>
                  ) : null}
                  <TextInput
                    ref={searchInputRef}
                    style={[
                      styles.searchInput,
                      !searchText && styles.searchInputTextHidden,
                    ]}
                    value={searchText}
                    onChangeText={setSearchText}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    multiline={false}
                    accessibilityLabel={SEARCH_PLACEHOLDER}
                    onSubmitEditing={onSearchPress}
                  />
                </ContentWrapper>

                {searchText.length > 0 ? (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    hitSlop={{ top: 10, bottom: 10, right: 10 }}
                    onPress={() => setSearchText("")}
                  >
                    <Icons.crossIcon style={styles.searchIcon} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {}}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Icons.searchIconPopular style={styles.searchIcon} />
                  </TouchableOpacity>
                )}
              </ContentWrapper>
            </ContentWrapper>
            <Animated.View
              pointerEvents={isDropdownOpen ? "auto" : "none"}
              style={[
                styles.dropdownList,
                {
                  opacity: dropdownOpacity,
                  transform: [{ translateY: dropdownTranslateY }],
                },
              ]}
            >
              {DROPDOWN_ITEMS.map(renderDropdownItem)}
            </Animated.View>
          </ContentWrapper>
        </ContentWrapper>
        <ContentWrapper customStyle={styles.popularSearchesContainer}>
          {popularSearches?.length > 0 && (
            <TextWrapper
              h16
              semibold
              title="Popular searches"
              style={styles.sectionTitle}
            />
          )}
          <ContentWrapper row wrap customStyle={styles.chipsContainer}>
            {isPopularSearchesLoading ? (
              <ActivityIndicator
                size={"small"}
                style={{ ...StyleSheet.absoluteFill, marginTop: vh(50) }}
              />
            ) : (
              popularSearches?.map(renderPopularSearchChip)
            )}
          </ContentWrapper>
        </ContentWrapper>
      </ContentWrapper>
    </ContentWrapper>
  );
};

export default PopularSearches;
