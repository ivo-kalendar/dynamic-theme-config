import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "~/system/utils/hooks/useGlobal"
import { useGetAllUsers } from "~/system/utils/hooks/useUserActions";
import UserSelect from "~/views/user-select/UserSelect";

export default function UserSelectRoute() {
    const { users, selected_user } = useGlobalState();
    const navigate = useNavigate();
    const getAllUsers = useGetAllUsers();

    useEffect(() => {
        if (!selected_user) getAllUsers();
        else navigate("/");
    }, [selected_user]);

    return <UserSelect users={users} />
}