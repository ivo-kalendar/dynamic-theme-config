import Constants from "~/system/config/Constants";
import { State } from "./GlobalConfig";
import { nanoid } from "nanoid";

const { Colections, _SELECTED_USER } = Constants.LocalStorageKeys;

/** 
 * Global reducer function that handles state updates based on dispatched actions.
 * @param {StateConfig} state - The current state of the application.
 * @param {ReducerAction} action - The action to be processed.
 * @returns {StateConfig} The updated state.
 */
export default (state, action) => {
    switch (action.type) {
        case State.Action.INIT: {
            if (!localStorage.getItem(Colections.USERS)) {
                localStorage.setItem(Colections.USERS, JSON.stringify(Constants.INITIAL_USERS));
            }
            if (!localStorage.getItem(Colections.THEMES)) {
                localStorage.setItem(Colections.THEMES, JSON.stringify(Constants.INITIAL_THEMES));
            }
            return state
        }

        case State.Action.GET_ALL_USERS: {
            const data = localStorage.getItem(Colections.USERS);
            return { ...state, users: data ? JSON.parse(data) : [] }
        }

        case State.Action.GET_ALL_THEMES: {
            const data = localStorage.getItem(Colections.THEMES);
            return { ...state, themes: data ? JSON.parse(data) : [] }
        }

        case State.Action.CLEAR_USERS: {
            return { ...state, users: [] }
        }

        case State.Action.CLEAR_THEMES: {
            return { ...state, themes: [] }
        }

        case State.Action.ADD_NEW_USER: {
            const new_user = { ...Constants.NEW_USER, _id: nanoid() };
            const updated_users = [...state.users, new_user];
            localStorage.setItem(Colections.USERS, JSON.stringify(updated_users));
            return { ...state, users: updated_users }
        }

        case State.Action.REMOVE_USER: { // payload: user_id -- @type {string}
            const updated_users = state.users.filter((user) => {
                if (user.role === "admin") return true // за никогаш да неможе да се избрише админ корисникот
                return user._id !== action.payload
            });

            localStorage.setItem(Colections.USERS, JSON.stringify(updated_users));
            return { ...state, users: updated_users }
        }

        case State.Action.ADD_NEW_THEME: {
            const new_theme = { ...Constants.NEW_THEME, _id: nanoid() };
            const updated_themes = [...state.themes, new_theme];
            localStorage.setItem(Colections.THEMES, JSON.stringify(updated_themes));
            return { ...state, themes: updated_themes }
        }

        case State.Action.REMOVE_THEME: { // payload: theme_id -- @type {string}
            const updated_themes = state.themes.filter((theme) => {
                if (theme.default) return true; // никогаш да неможе да се избрише темата која е поставена како дефолтна
                return theme._id !== action.payload;
            });
            localStorage.setItem(Colections.THEMES, JSON.stringify(updated_themes));
            return { ...state, themes: updated_themes }
        }

        case State.Action.UPDATE_USER: { // payload: updated_user_object @type {User}
            /** @type {User[]} */
            const users = JSON.parse(localStorage.getItem(Colections.USERS) || "[]");
            const updated_users = users.map((user) => {
                return user._id === action.payload._id ? action.payload : user
            });
            localStorage.setItem(Colections.USERS, JSON.stringify(updated_users));
            return { ...state, users: updated_users }
        }

        case State.Action.UPDATE_THEME: { // payload: updated_theme_object @type {Theme}
            /** @type {Theme[]} */
            const themes = JSON.parse(localStorage.getItem(Colections.THEMES) || "[]");
            const updated_themes = themes.map((theme) => {
                return theme._id === action.payload._id ? action.payload : theme
            });
            localStorage.setItem(Colections.THEMES, JSON.stringify(updated_themes));
            return { ...state, themes: updated_themes }
        }

        case State.Action.SET_DEFAULT_THEME: { // payload: theme_id @type {string}
            const updated_themes = state.themes.map(theme => ({
                ...theme,
                default: theme._id === action.payload
            }));
            localStorage.setItem(Colections.THEMES, JSON.stringify(updated_themes));
            return { ...state, themes: updated_themes }
        }

        case State.Action.SELECT_THEME: { // payload: theme_id @type {string}
            /** @type {User[]} */
            const users = JSON.parse(localStorage.getItem(Colections.USERS) || "[]");
            /** @type {Theme[]} */
            const themes = state.themes.length ? state.themes : JSON.parse(localStorage.getItem(Colections.THEMES) || "[]");

            const selected_theme = themes.find(theme => theme._id === action.payload);
            const default_theme = themes.find(theme => theme.default) || themes[0];

            const theme_version = selected_theme ? selected_theme.version : default_theme.version;

            /** @type {User | null} */ let selected_user = null
            /** @type {User[]} */ const updated_users = []

            for (let i = 0; i < users.length; i++) {
                const user = users[i];
                if (user._id === state.selected_user?._id) {
                    user._selected_theme = action.payload;
                    user.theme_version = theme_version;
                    selected_user = user;
                }
                updated_users.push(user)
            }

            if (!selected_user) return state; // No user selected, no update // maybe i can log something?
            localStorage.setItem(Colections.USERS, JSON.stringify(updated_users));
            localStorage.setItem(_SELECTED_USER, selected_user._id);
            return { ...state, selected_user }
        }

        case State.Action.SELECT_USER: { // payload: user_id @type {string}
            /** @type {User[]} */
            const users = JSON.parse(localStorage.getItem(Colections.USERS) || "[]");
            const selected_user = users.find(user => user._id === action.payload) || null;
            if (!selected_user) return state;

            localStorage.setItem(_SELECTED_USER, selected_user?._id);
            const title = selected_user ? `DTC | ${selected_user.name}` : "Dynamic Theme Configuration";
            document.title = title;
            return { ...state, selected_user }
        }

        case State.Action.SYNC_USER: {
            const _user_id = localStorage.getItem(_SELECTED_USER);
            if (!_user_id) return state;

            /** @type {User[]} */
            const users = JSON.parse(localStorage.getItem(Colections.USERS) || "[]");
            const selected_user = users.find(user => user._id === _user_id) || null;

            const title = selected_user ? `DTC | ${selected_user.name}` : "Dynamic Theme Configuration";
            document.title = title;
            return { ...state, selected_user }
        }

        case State.Action.LOG_OUT: {
            localStorage.removeItem(_SELECTED_USER);
            document.title = "Dynamic Theme Configuration";
            return { ...state, themes: [], selected_user: null }
        }

        case State.Action.RESET: {
            localStorage.removeItem(Colections.USERS);
            localStorage.removeItem(Colections.THEMES);
            localStorage.removeItem(_SELECTED_USER);
            return State.Config;
        }
        
        default: return state;
    }
};
