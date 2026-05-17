import clsx from "clsx";
import styles from "./UserCard.module.css";
import { useRemoveUser, useSelectUser } from "~/system/utils/hooks/useUserActions";
import { motion } from "framer-motion";
import { useGetAllThemes } from "~/system/utils/hooks/useThemeActions";


/**
 * @param {Object} props
 * @param {User} props.user
 * @returns {import("react").JSX.Element}
 */
export default function UserCard({ user }) {
    const removeUser = useRemoveUser();
    const selectUser = useSelectUser();
    const getAllThemes = useGetAllThemes();
    const is_admin = user.role === "admin";

    const onSelectUser = () => {
        selectUser(user._id);
        getAllThemes()
    }

    return (
        <motion.div
            layout
            transition={{
                // layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                // layout: { duration: 0.4, ease: "backInOut" },
                // opacity: { duration: 0.2 }
                duration: 0.2
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={clsx(styles.card, is_admin && styles.adminCard)}
        >
            <div className={styles.clickableArea} onClick={onSelectUser}>
                <div className={styles.avatar}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h3 className={styles.userName}>{user.name}</h3>
                <span className={styles.roleTag}>{user.role}</span>
            </div>

            {!is_admin && (
                <button
                    className={styles.removeBtn}
                    onClick={(e) => {
                        e.stopPropagation();
                        removeUser(user._id);
                    }}
                    title="Remove user"
                >
                    ✕
                </button>
            )}
        </motion.div>
    );
}