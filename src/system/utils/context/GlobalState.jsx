import { useReducer } from 'react';
import GlobalContext from './GlobalContext';
import globalReducer from './globalReducer';
import { State } from './GlobalConfig';

/** 
 * Creates a global state provider with the specified initial state and actions.
 * @param {import('react').PropsWithChildren} props - The children components that will have access to the global state.
 * @returns {import('react').JSX.Element} A provider component that wraps the children with the global state context.
 */
const GlobalState = (props) => {
    const [state, dispatch] = useReducer(globalReducer, State.Config)

    return (
        <GlobalContext.Provider value={{ ...state, dispatch }}>
            {props.children}
        </GlobalContext.Provider>
    );
};

export default GlobalState;