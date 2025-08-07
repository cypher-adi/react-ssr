import types from "./types";

const addToast = (obj: Record<string, any>) => ({
    type: types.ADD_TOAST,
    payload: {
        id: Date.now(),
        ...obj,
    },
});

const removeToast = (id: number) => ({
    type: types.REMOVE_TOAST,
    payload: id,
});

const clearAllToast = () => ({
    type: types.CLEAR_ALL_TOAST,
});

const showButtonToolTip = (payload: Record<string, any> = {}) => ({
    type: types.SHOW_BUTTON_TOOLTIP,
    payload,
});

export {addToast, removeToast, clearAllToast, showButtonToolTip};