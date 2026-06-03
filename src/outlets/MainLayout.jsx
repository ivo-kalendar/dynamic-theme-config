import { Navigate, useLocation } from "react-router";
import Constants from "~/system/config/Constants";
import PageTransition from "~/outlets/PageTransition";
import { useGlobalState, useInitApp } from "~/system/utils/hooks/useGlobal";
import { useEffect, useState } from "react";
import { useSyncUser } from "~/system/utils/hooks/useUserActions";
import Footer from "~/views/footer/Footer";
import Navbar from "~/views/navbar/Navbar";
import { useGetSelectedInlineStyles } from "~/system/utils/hooks/useThemeActions.js";

export default function MainLayout() {
    const [isInitialized, setIsInitialized] = useState(false);
    const initApp = useInitApp();
    const syncUser = useSyncUser();
    const location = useLocation();
    const { selected_user } = useGlobalState()

    const is_dev_mode = Constants.WEBSITE_IN_DEVELOPMENT;
    const themeStyles = useGetSelectedInlineStyles();

    useEffect(() => {
        if (!is_dev_mode) {
            initApp();
            syncUser();
        }
        setIsInitialized(true);
    }, []);

    if (!isInitialized) return null; // Да почека за иницијализација поради Animation navigation

    const is_on_dev_page = location.pathname === "/development";
    
    if (is_dev_mode && !is_on_dev_page) return <Navigate to="/development" replace />;
    if (!is_dev_mode && is_on_dev_page) return <Navigate to="/" replace />;

    if (!is_dev_mode) {
        // Не се потребни, ова е само за да избегне exit на анимациите на прв влез, рутите си се самите заштитени
        const is_on_select_user_page = location.pathname === "/user-select";
        const is_on_theme_config_page = location.pathname === "/theme-config";
        const is_admin = selected_user?.role === "admin";
        
        if (!selected_user && !is_on_select_user_page) return <Navigate to="/user-select" replace />;
        if (!is_admin && is_on_theme_config_page) return <Navigate to="/" replace />;
        // ------------------------------------------------------------------------------------------------------
    }

    return (
        <>
            <Navbar />
            <main className="app-container" style={themeStyles}>
                <PageTransition /> {/* во транзицијата е Outlet */}
            </main>
            <Footer />
        </>
    );
}