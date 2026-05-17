import { useEffect } from "react";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import { useGetAllThemes } from "~/system/utils/hooks/useThemeActions";
import { useClearUsers, useGetAllUsers } from "~/system/utils/hooks/useUserActions";
import ThemeSelect from "~/views/theme-select/ThemeSelect";

export default function DashboardRoute() {
    const { selected_user, themes, users } = useGlobalState();

    const clearUsers = useClearUsers();
    const getAllUsers = useGetAllUsers();
    const getAllThemes = useGetAllThemes();

    const is_admin = selected_user?.role === "admin"

    useEffect(() => {
        if (!!users.length && !is_admin) clearUsers()
        if (!users.length && is_admin) getAllUsers();
        if (!themes.length) getAllThemes();
    }, []);

    if (!themes) return null
    return <ThemeSelect />
}