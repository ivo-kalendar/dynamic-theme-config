import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ConfigCard from "./components/ConfigCard";
import AddConfigCard from "./components/AddConfigCard";
import styles from "./ThemeConfig.module.css";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";

/**
 * @param {Object} props
 * @param {Theme[]} props.themes
 */
export default function ThemeConfig({ themes }) {
    /** @type {[string|null, function]} */
    const [editingId, setEditingId] = useState(null);
    const { selected_user } = useGlobalState();

    if (!themes.length || !selected_user) return null;

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Theme Configuration</h1>
                <p className={styles.subtitle}>Manage system themes and color palettes</p>
            </header>

            <div className={styles.themeGrid}>
                <AnimatePresence mode="popLayout" initial={false}>
                    {themes.map((theme) => (
                        <ConfigCard
                            key={theme._id}
                            theme={theme}
                            isEditing={editingId === theme._id}
                            onEdit={() => setEditingId(editingId === theme._id ? null : theme._id)}
                            onClose={() => setEditingId(null)}
                        />
                    ))}
                    <AddConfigCard key="add-new-theme-btn" />
                </AnimatePresence>
            </div>
        </div>
    );
}