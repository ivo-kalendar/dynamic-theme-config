/** Initial state configuration */
const InitialStateConfig = {
    users: [],
    themes: [],
    selected_user: null,
};

/** Reducer Actions Types */
const Action = {
    RESET: 0,
    INIT: 1,

    GET_ALL_USERS: 2,
    GET_ALL_THEMES: 3,
    CLEAR_USERS: 4,
    CLEAR_THEMES: 5,

    ADD_NEW_USER: 6,
    REMOVE_USER: 7,
    ADD_NEW_THEME: 8,
    REMOVE_THEME: 9,

    UPDATE_USER: 10,
    UPDATE_THEME: 11,

    SET_DEFAULT_THEME: 12,
    SELECT_THEME: 13,
    SELECT_USER: 14,
    SYNC_USER: 15,

    LOG_OUT: 16,
};

/** Global State Config and Actions */
const State = Object.freeze({ Action, Config: InitialStateConfig });

export { State, InitialStateConfig, Action };