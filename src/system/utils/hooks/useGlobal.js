import { useContext } from "react";
import GlobalContext from "../context/GlobalContext.js";
import { Action } from "../context/GlobalConfig.js";

/** Get the global context. */
export function useGlobalContext() {
    return useContext(GlobalContext);
}

/** Retrieves the global state from the global context. */
export function useGlobalState() {
    const context = useGlobalContext();
    const { dispatch, ...state } = context;
    return state;
}

/** Retrieves the dispatch function from the global context. */
export function useGlobalDispatch() {
    const { dispatch } = useContext(GlobalContext);
    return dispatch;
}




/** Initialize the application logic. */
export function useInitApp() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.INIT });
}

/** Reset the state logic. */
export function useResetApp() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.RESET });
}