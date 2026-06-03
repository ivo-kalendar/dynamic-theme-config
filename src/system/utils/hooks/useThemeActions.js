import { Action } from "../context/GlobalConfig";
import { useGlobalDispatch, useGlobalState } from "./useGlobal";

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

/** get the inline styles for the currently selected theme */
export function useGetSelectedInlineStyles() {
    const { selected_user, themes = [] } = useGlobalState();

    const selected_theme = themes.find((theme) => {
        if (!selected_user?._selected_theme) return theme.default;
        return theme._id === selected_user._selected_theme
    })

    if (!selected_theme) return;

    const bgRgb = hexToRgbString(selected_theme.background);
    const textRgb = hexToRgbString(selected_theme.text);
    const accentRgb = hexToRgbString(selected_theme.selected_option);

    return {
        "--bg-color": `rgba(${bgRgb}, 0.62)`,
        "--nav-bg-color": `rgba(${bgRgb}, 0.31)`,
        "--surface-color": `rgba(${bgRgb}, 0.90)`,

        "--text-main": `rgba(${textRgb}, 1)`,
        "--text-muted": `rgba(${textRgb}, 0.7)`,

        "--primary": `rgba(${accentRgb}, 1)`,
        "--primary-hover": `rgba(${accentRgb}, 0.85)`,
        "--accent": `rgba(${accentRgb}, 1)`,

        "--border-color": `rgba(${textRgb}, 0.2)`,
        
        backgroundColor: "var(--bg-color)",
        color: "var(--text-main)",
        transition: "all 0.4s ease" 
    };
}


/** 
 * Convert hex to rgb string 
 * @param {string} hex
 * @returns {string}
 */
function hexToRgbString(hex) {
    hex = hex.replace(/^#/, '');
    
    if (hex.length === 3) {
        hex = hex.split('').map(char => char + char).join('');
    }
    
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return `${r}, ${g}, ${b}`;
};