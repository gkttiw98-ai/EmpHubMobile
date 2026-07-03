interface ArgsType {
  isToast?: boolean;
  children: ReactNode;
  isCrossIcon?: boolean;
  isCenterModal?: boolean;
  onBackDrop?: () => void;
  containerStyle?: ViewStyle;
  snapPoints?: string | number[];
}

interface ModalControllerProps {
  visibleModalKey: null | string;
  refs: Record<
    string,
    {
      open: (args: { cb?: () => void; onClose?: () => void }) => void;
      close: (args: { cb?: () => void }) => void;
    }
  >;
  reopenTimeoutRef: null | NodeJS.Timeout;
  autoCloseTimeoutRef: null | NodeJS.Timeout;
  register: (
    key: string,
    ref: {
      open: (args: { cb?: () => void; onClose?: () => void }) => void;
      close: (args: { cb?: () => void }) => void;
    },
  ) => void;
  open: (key: string, args?: ArgsType & { autoClose?: boolean }) => void;
  hasRef: (key: string) => boolean;
  close: (key: string, args?: { cb?: () => void }) => void;
  openWithTimeout: (
    key: string,
    args?: ArgsType & { autoClose?: boolean },
  ) => void;
  autoClose: (key: string, args?: ArgsType & { autoClose?: boolean }) => void;
  BOTTOM_SEARCH_SHEET: string;
  BOTTOM_BASE_SHEET: string;
}
