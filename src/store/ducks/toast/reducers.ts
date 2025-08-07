import reducerRegistry from "../../reducerRegistery";
import types from "./types";
import type {Toast} from "./toast.types";


type initialStateType = {
    toasts: Array<Toast>
}
const initialState : initialStateType = {
    toasts: [],
};

const toastReducer = (state = initialState, action : {type:string, payload : Toast | number}) => {
    switch (action.type) {
        case types.ADD_TOAST: {

            const isSimilarToastExist = state.toasts?.some(toast => toast.message === (action.payload as Toast)?.message);
            if (!isSimilarToastExist) {
                return {
                    ...state,
                    toasts: [...state.toasts, action.payload],
                };
            }
            return state;
        }
        case types.REMOVE_TOAST:
            return {
                ...state,
                toasts: state.toasts.filter((toast) => toast?.id !== action.payload),
            };
        case types.CLEAR_ALL_TOAST:
            return {
                ...state,
                toasts: []
            };
        default:
            return state;
    }
};

reducerRegistry.register("toast", toastReducer);
export default toastReducer;