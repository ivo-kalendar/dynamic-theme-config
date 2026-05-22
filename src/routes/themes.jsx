import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import { useGetAllThemes } from "~/system/utils/hooks/useThemeActions";
import ThemeConfig from "~/views/theme-config/ThemeConfig";

export default function ThemesRoute() {
    const { selected_user, themes } = useGlobalState();
    const getAllThemes = useGetAllThemes();
    const navigate = useNavigate();

    useEffect(() => {
        if (!themes.length) getAllThemes();
        
        if (!selected_user) {
            navigate("/user-select");
        } else if (selected_user.role !== "admin") {
            navigate("/");
        }
    }, [selected_user]);

    return <ThemeConfig themes={themes} />;
}