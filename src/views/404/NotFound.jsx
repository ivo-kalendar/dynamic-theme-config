import { NavLink } from "react-router";
import clsx from "clsx";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import styles from "./NotFound.module.css";

export default function NotFound() {
    const { selected_user } = useGlobalState();

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <span className={clsx(styles.badge, styles.errorBadge)}>
                    Error 404
                </span>

                <h1 className={styles.title}>Lost in Space?</h1>
                <h2 className={styles.subtitle}>This page does not exist</h2>

                <p className={styles.description}>
                    The requested URL was not found on this server.
                    <br />
                    It might have been moved or deleted.
                </p>

                <div className={styles.navigation}>
                    <span className={styles.label}>Back to:</span>
                    <NavLink
                        to={selected_user ? "/" : "/user-select"}
                        className={"link"}
                    >
                        {selected_user ? "Dashboard" : "User Selection"}
                    </NavLink>
                </div>
            </div>
        </div>
    );
}