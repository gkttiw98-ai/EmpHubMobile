export const BottomSheetManager = {
  currentSheet: null as any,

  open(ref: any) {
    this.currentSheet = ref;
  },

  close() {
    this.currentSheet?.close?.();
    this.currentSheet = null;
  },

  isOpen() {
    return !!this.currentSheet;
  },
};