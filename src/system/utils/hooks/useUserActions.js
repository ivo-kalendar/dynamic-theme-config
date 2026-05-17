import { Action } from "../context/GlobalConfig";
import { useGlobalDispatch } from "./useGlobal";

/** get all users from local storage to state */
export function useGetAllUsers() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.GET_ALL_USERS });
}

/** add a new user to local storage and state */
export function useAddNewUser() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.ADD_NEW_USER });
}

/** remove a user from local storage and state */
export function useRemoveUser() {
    const dispatch = useGlobalDispatch();
    /** @param {string} user_id - the id of the user to be removed */
    return (user_id) => dispatch({ type: Action.REMOVE_USER, payload: user_id });
}

/** select a user and set it as the current user in state */
export function useSelectUser() {
    const dispatch = useGlobalDispatch();
    /** @param {string} user_id - the id of the user to be selected */
    return (user_id) => dispatch({ type: Action.SELECT_USER, payload: user_id });
}

/** sync the selected user from local storage to state */
export function useSyncUser() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.SYNC_USER });
}

/** log out the current user by removing it from local storage and state */
export function useLogOut() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.LOG_OUT });
}

/** update a user in local storage and state */
export function useUpdateUser() {
    const dispatch = useGlobalDispatch();
    /** @param {User} updated_user - the updated user object to be saved */
    return (updated_user) => dispatch({ type: Action.UPDATE_USER, payload: updated_user });
}

/** clear all users from state */
export function useClearUsers() {
    const dispatch = useGlobalDispatch();
    return () => dispatch({ type: Action.CLEAR_USERS });
}