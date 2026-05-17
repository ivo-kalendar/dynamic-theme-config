import { useEffect, useState } from "react";
import styles from "./InfoPopup.module.css";
import { motion } from "framer-motion";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import { useSelectTheme } from "~/system/utils/hooks/useThemeActions";

export default function InfoPopup() {
    const { selected_user, themes } = useGlobalState();
    const selectTheme = useSelectTheme();
    const [popupContent, setPopupContent] = useState(/** @type {PopupConfig|null} */ (null));

    useEffect(() => {
        if (!selected_user || !themes.length || !selected_user._selected_theme) return;

        const current_theme = themes.find((t) => t._id === selected_user._selected_theme);
        const default_theme = themes.find((t) => t.default) || themes[0];

        if (!current_theme) {
            setPopupContent({
                type: "MISSING",
                title: "Theme Unavailable",
                message: "The theme you previously selected has been removed. Reverting to default.",
                onConfirm: () => {
                    selectTheme(default_theme._id);
                    setPopupContent(null);
                }
            });
        } else if (current_theme.version !== selected_user.theme_version) {
            setPopupContent({
                type: "UPDATED",
                title: "Theme Updated",
                message: "The administrator has updated your current theme with new visual changes.",
                onConfirm: () => {
                    selectTheme(current_theme._id);
                    setPopupContent(null);
                }
            });
        }
    }, [selected_user, themes]);

    useEffect(() => {
        if (popupContent) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [popupContent]);

    if (!popupContent) return null;

    return (
        <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
        >
            <motion.div
                className={styles.popup}
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{
                    scale: 1,
                    y: 0,
                    opacity: 1,
                    transition: { type: "spring", stiffness: 300, damping: 25 }
                }}
                exit={{ scale: 0.8, y: 20, opacity: 0 }}
            >
                <div className={styles.iconWrapper}>
                    {popupContent.type === "MISSING" ? "⚠️" : "🔄"}
                </div>
                <h2>{popupContent.title}</h2>
                <p>{popupContent.message}</p>
                <button className={styles.confirmBtn} onClick={popupContent.onConfirm}>
                    I Understand
                </button>
            </motion.div>
        </motion.div>
    );
}