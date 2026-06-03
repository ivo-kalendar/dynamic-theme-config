import { NavLink } from "react-router";
import clsx from "clsx";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import { useLogOut } from "~/system/utils/hooks/useUserActions";
import styles from "./Navbar.module.css";
import { useGetSelectedInlineStyles } from "~/system/utils/hooks/useThemeActions.js";

export default function Navbar() {
    const { selected_user } = useGlobalState();
    const logOut = useLogOut();
    const themeStyles = useGetSelectedInlineStyles();

    return (
        <nav className={styles.navbar} style={themeStyles}>
            <div className={clsx(styles.container, !selected_user && styles.centered)}>

                {!selected_user ? (
                    <span className={styles.appTitle}>
                        Dynamic Theme Configuration
                    </span>
                ) : (
                    <>
                        <div className={styles.leftSection}>
                            <div className={styles.navLinks}>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) => clsx("link", styles.navItem, isActive && styles.active)}
                                >
                                    Dashboard
                                </NavLink>

                                {selected_user.role === "admin" && (
                                    <NavLink
                                        to="/theme-config"
                                        className={({ isActive }) => clsx("link", styles.navItem, isActive && styles.active)}
                                    >
                                        Theme Configuration
                                    </NavLink>
                                )}
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button onClick={logOut} className={clsx("link", styles.logoutBtn)}>
                                Log Out
                            </button>
                        </div>
                    </>
                )}
            </div>
        </nav>
    );
}