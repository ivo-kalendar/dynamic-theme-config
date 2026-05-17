import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useGlobalState } from "~/system/utils/hooks/useGlobal"
import { useGetAllUsers } from "~/system/utils/hooks/useUserActions";
import UserSelect from "~/views/user-select/UserSelect";

export default function UserSelectRoute() {
    const { users, selected_user } = useGlobalState();
    if (selected_user) return <Navigate to="/" replace />;

    const getAllUsers = useGetAllUsers();

    useEffect(() => {
        getAllUsers();
    }, []);

    return <UserSelect users={users} />
}