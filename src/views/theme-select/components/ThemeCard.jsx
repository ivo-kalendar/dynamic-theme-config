import clsx from "clsx";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";
import styles from "./ThemeCard.module.css";
import { useSelectTheme } from "~/system/utils/hooks/useThemeActions";

/**
 * @param {object} props 
 * @param {Theme} props.theme 
 */
export default function ThemeCard({ theme }) {
    const { selected_user } = useGlobalState();
    const selectTheme = useSelectTheme();

    if (!selected_user) return null
    const is_default = !selected_user._selected_theme && theme.default
    const is_active = selected_user._selected_theme === theme._id
    const active_or_default = is_active || is_default

    const handleSelect = () => {
        if (is_active || !selected_user) return;
        selectTheme(theme._id);
    };

    return (
        <div className={clsx(styles.card, active_or_default && styles.activeCard)} onClick={handleSelect}>
            <div
                className={styles.colorPreview}
                style={{ backgroundColor: theme.background }}
            >
                <div
                    className={styles.colorSwatch}
                    style={{ backgroundColor: theme.text }}
                    title="Text Color"
                />
                <div
                    className={styles.colorSwatch}
                    style={{ backgroundColor: theme.selected_option }}
                    title="Primary Color"
                />

                {active_or_default && (
                    <div className={styles.activeBadge}>
                        {is_active ? "Active Theme" : "Auto Selected Theme"}
                    </div>
                )}
            </div>

            <div className={styles.cardInfo}>
                <h3 className={styles.themeName}>{theme.name}</h3>
                <div className={styles.metaData}>
                    <span>v{theme.version}</span>
                    {theme.default && <span className={styles.defaultTag}>Default</span>}
                </div>
            </div>
        </div>
    );
}