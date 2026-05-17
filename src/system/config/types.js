/**
 * @typedef {typeof import("~/system/utils/context/GlobalConfig").InitialStateConfig} InitialStateConfig
 */

/**
 * @typedef {typeof import("~/system/utils/context/GlobalConfig").Action[keyof typeof import("~/system/utils/context/GlobalConfig").Action]} Action
 */

/**
 * @typedef {any} Payload
 */

/**
 * @typedef {Object} ReducerAction
 * @property {Action} type
 * @property {Payload} [payload]
 */

/**
 * @typedef {import('react').Dispatch<ReducerAction>} ReducerDispatch
 */

/**
 * @typedef {StateConfig & { dispatch: ReducerDispatch }} GlobalState
 */



/**
 * @typedef {Object} Theme
 * @property {string} _id
 * @property {string} name
 * @property {number} version
 * @property {string} background
 * @property {string} text
 * @property {string} selected_option
 * @property {boolean} default
 */

/**
 * @typedef {Object} User
 * @property {string} _id
 * @property {string|null} _selected_theme
 * @property {string} name
 * @property {"admin" | "customer"} role
 * @property {number} theme_version
 */

/**
 * @typedef {Object} StateConfig
 * @property {User[]} users
 * @property {Theme[]} themes
 * @property {User|null} selected_user
 */



/**
 * @typedef {Object} PopupConfig
 * @property {"MISSING" | "UPDATED"} type
 * @property {string} title
 * @property {string} message
 * @property {(import("react").MouseEventHandler)} onConfirm
 */