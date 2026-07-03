const REOPEN_TIMEOUT_MS = 400;
const AUTO_CLOSE_TIMEOUT_MS = 7000;

const ModalController: ModalControllerProps = {
  visibleModalKey: null,
  refs: {},
  reopenTimeoutRef: null,
  autoCloseTimeoutRef: null,

  /**
   * 
   * @param key 
   * @param ref 
   */
  register(key, ref) {
    console.log("inside modal-controller.ts", key, "\n", ref);
    this.refs[key] = ref;
  },

  /**
   * 
   * @param key 
   * @param args 
   * @returns nothing but opens the bottomsheet
   */
  open(key: string, ...args) {
    if (!this.hasRef(key)) {
      return;
    }

    const options = args[0] ?? { autoClose: null };

    const { autoClose } = options;

    if (this.visibleModalKey) {
      this.close(this.visibleModalKey, {
        cb: () => this.openWithTimeout(key, ...args),
      });
    } else {
      this.refs[key].open({
        ...options,
        cb: () => (this.visibleModalKey = key),
        onClose: () => {
          this.visibleModalKey = null;
        },
      });
      if (autoClose) {
        this.autoClose(key, ...args);
      }
    }
  },

  /**
   * 
   * @param key 
   * @param args 
   */
  openWithTimeout(key, ...args) {
    if (this.reopenTimeoutRef) {
      clearTimeout(this.reopenTimeoutRef);
      this.reopenTimeoutRef = null;
    }
    this.reopenTimeoutRef = setTimeout(() => {
      this.open(key, ...args);
    }, REOPEN_TIMEOUT_MS);
  },

  /**
   * 
   * @param key 
   * @param args 
   * @returns nothing but closes the bottomsheet
   */
  close(key, ...args) {
    if (!this.hasRef(key)) {
      return;
    }

    const options = args[0] ?? {};
    this.refs[key].close(options);
    this.visibleModalKey = null;

    if (this.autoCloseTimeoutRef) {
      clearTimeout(this.autoCloseTimeoutRef);
    }
  },

  /**
   * 
   * @param key 
   * @param args 
   */
  autoClose(key, ...args) {
    if (this.autoCloseTimeoutRef) {
      clearTimeout(this.autoCloseTimeoutRef);
    }
    this.autoCloseTimeoutRef = setTimeout(() => {
      this.close(key, ...args);
    }, AUTO_CLOSE_TIMEOUT_MS);
  },

  hasRef(key) {
    return !!this.refs[key];
  },

  BOTTOM_SEARCH_SHEET: "bottom_search_sheet",
  BOTTOM_BASE_SHEET: "bottom_base_sheet",
};

export { ModalController };
