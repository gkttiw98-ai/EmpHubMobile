import React, {
  forwardRef,
  useRef,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import BottomSheetLib from "@gorhom/bottom-sheet";
import { View, StyleSheet } from "react-native";

export const BottomSheet = forwardRef((props, ref) => {
  const sheetRef = useRef<BottomSheetLib>(null);

  const snapPoints = useMemo(() => ["50%"], []);

  const [content, setContent] = useState<React.ReactNode>(null);
  const onCloseRef = useRef<(() => void) | null>(null);

  // 👇 Expose custom API
  useImperativeHandle(ref, () => ({
    open: ({ cb, onClose, content }) => {
      setContent(content || null);
      onCloseRef.current = onClose || null;

      sheetRef.current?.expand();
      cb?.();
    },

    close: ({ cb }) => {
      sheetRef.current?.close();
      cb?.();
    },
  }));

  const handleClose = () => {
    onCloseRef.current?.();
    onCloseRef.current = null;
    setContent(null);
  };

  return (
    <BottomSheetLib
      ref={sheetRef}
      index={-1} // initially closed
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={handleClose}
    >
      <View style={styles.container}>{content}</View>
    </BottomSheetLib>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});