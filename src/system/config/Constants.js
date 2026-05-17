import packageJson from "../../../package.json";

/** @type {Theme} */
const NEW_THEME = {
    _id: "", // will generate in reducer
    version: 1,
    name: "New Theme",
    background: "#ffffff",
    text: "#000000",
    selected_option: "#aaa",
    default: false,
}

/** @type {User} */
const NEW_USER = {
    _id: "", // will generate in reducer
    name: "New User",
    role: "customer",
    _selected_theme: "",
    theme_version: 1,
}


/** @type {Theme[]} */
const INITIAL_THEMES = [
    {
        _id: "1",
        version: 1,
        name: "Light Theme",
        background: "#ffffff",
        text: "#000000",
        selected_option: "#aaa",
        default: true,
    },
    {
        _id: "2",
        version: 1,
        name: "Dark Theme",
        background: "#000000",
        text: "#ffffff",
        selected_option: "#333",
        default: false,
    },
]


/** @type {User[]} */
const INITIAL_USERS = [
    {
        _id: "1",
        name: "Admin User",
        role: "admin",
        _selected_theme: "",
        theme_version: 1,
    },
    {
        _id: "2",
        name: "Regular User",
        role: "customer",
        _selected_theme: "",
        theme_version: 1,
    },
];

const LocalStorageKeys = {
    _SELECTED_USER: "selected_user",
    Colections: {
        USERS: "db_users",
        THEMES: "db_themes",
    },
};

const Constants = Object.freeze({
    WEBSITE_IN_DEVELOPMENT: import.meta.env.VITE_WEBSITE_IN_DEVELOPMENT === "true",
    APP_VERSION: packageJson.version,
    INITIAL_THEMES,
    INITIAL_USERS,
    NEW_THEME,
    NEW_USER,
    LocalStorageKeys
});

export default Constants