let toastRef: any = null;
 
export const setToastRef = (ref: any) => {
  console.log("ref inside toast", ref);
  toastRef = ref;
};
 
export const showToast = (
  message: string,
  type: "success" | "error" | "warning" = "success"
) => {
  if (toastRef) {
    toastRef.show(message, type);
  }
};