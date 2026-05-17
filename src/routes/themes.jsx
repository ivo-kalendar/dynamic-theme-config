import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import { useGetAllThemes } from "~/system/utils/hooks/useThemeActions";
import ThemeConfig from "~/views/theme-config/ThemeConfig";

export default function ThemesRoute() {
    const { selected_user, themes } = useGlobalState();
    const getAllThemes = useGetAllThemes();

    useEffect(() => {
        if (!themes.length) getAllThemes();
    }, []);

    if (!selected_user || selected_user.role !== "admin") return <Navigate to="/" />;
    return <ThemeConfig themes={themes} />;
}