import { createContext } from "react";
import { State } from "./GlobalConfig";

/** @type {GlobalState} */
const global = {
    ...State.Config,
    dispatch: () => { throw new Error("Dispatch used outside of Provider"); }
}

const GlobalContext = createContext(global);

export default GlobalContext;