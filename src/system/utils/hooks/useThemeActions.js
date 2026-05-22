import { Action } from "../context/GlobalConfig";
import { useGlobalDispatch } from "./useGlobal";

/** get all themes from local storage to state */
export function useGetAllThemes() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.GET_ALL_THEMES });
}

/** clear themes from state */
export function useClearThemes() { // не би требало да ја користам, со logout праам исто
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.CLEAR_THEMES });
}

/** Add new theme to state and local storage */
export function useAddNewTheme() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.ADD_NEW_THEME });
}

/** remove a theme from local storage and state */
export function useRemoveTheme() {
    const dispatch = useGlobalDispatch();
    /** @param {string} theme_id - the id of the theme to be removed */
    return (theme_id) => dispatch({ type: Action.REMOVE_THEME, payload: theme_id });
}

/** update a theme in local storage and state */
export function useUpdateTheme() {
    const dispatch = useGlobalDispatch();
    /** @param {Theme} updated_theme - the updated theme object to be saved */
    return (updated_theme) => dispatch({ type: Action.UPDATE_THEME, payload: updated_theme });
}

/** set a theme as default in local storage and state */
export function useSetDefaultTheme() {
    const dispatch = useGlobalDispatch();
    /** @param {string} theme_id - the id of the theme to be set as default */
    return (theme_id) => dispatch({ type: Action.SET_DEFAULT_THEME, payload: theme_id });
}

/** select a theme for the currently logged in user and save the selection in local storage and state */
export function useSelectTheme() {
    const dispatch = useGlobalDispatch();
    /** @param {string} [theme_id] - the id of the theme to be selected */
    return (theme_id = "") => dispatch({ type: Action.SELECT_THEME, payload: theme_id });
}