import React from "react";
import { Image, TouchableOpacity, StyleSheet } from "react-native";

interface ProfileAvatarProp {
    imageUrl: string;
    size: number;
  }

const ProfileAvatar = ({ imageUrl, size = 32 }:ProfileAvatarProp) => {
  return (
    <TouchableOpacity>
      <Image
        source={{ uri: imageUrl }}
        style={[
          styles.avatar,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 1,
    borderColor: "#ccc",
  },
});

export default ProfileAvatar;
