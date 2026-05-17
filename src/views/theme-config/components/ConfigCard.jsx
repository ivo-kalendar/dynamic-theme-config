import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import styles from "./ConfigCard.module.css";
import { useUpdateTheme, useRemoveTheme, useSetDefaultTheme } from "~/system/utils/hooks/useThemeActions";

/** 
 * @param {Object} props
 * @param {Theme} props.theme
 * @param {boolean} props.isEditing
 * @param {(event?: import("react").MouseEvent<HTMLDivElement>) => void} props.onEdit
 * @param {(event?: import("react").MouseEvent<HTMLButtonElement>) => void} props.onClose
 */
export default function ConfigCard({ theme, isEditing, onEdit, onClose }) {
    const updateTheme = useUpdateTheme();
    const removeTheme = useRemoveTheme();
    const setDefaultTheme = useSetDefaultTheme();

    const [form, setForm] = useState({ ...theme });

    useEffect(() => {
        setForm({ ...theme });
    }, [theme, isEditing]);

    const isDirty = JSON.stringify(theme) !== JSON.stringify(form);

    const handleSave = (/** @type {React.MouseEvent<HTMLButtonElement>} */ e) => {
        e.stopPropagation();
        if (!isDirty) {
            onClose();
            return;
        }

        const updatedTheme = {
            ...form,
            version: theme.version + 1
        };

        updateTheme(updatedTheme);
        onClose();
    };

    const handleMakeDefault = (/** @type {React.MouseEvent<HTMLButtonElement>} */ e) => {
        e.stopPropagation();
        setDefaultTheme(theme._id);
    };

    return (
        <motion.div
            layout
            transition={{
                layout: { duration: 0.4, type: "spring", bounce: 0.2 },
                opacity: { duration: 0.2 }
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={clsx(styles.card, isEditing && styles.editing)}
            onClick={onEdit}
        >
            <AnimatePresence mode="popLayout" initial={false}>

                {isEditing ? (
                    <motion.div
                        key="edit-mode"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        transition={{ duration: 0.2 }}
                        className={styles.editForm}
                        onClick={(e) => e.stopPropagation()}
                    >


                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Theme Name</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className={styles.nameInput}
                                placeholder="Enter theme name..."
                            />
                        </div>

                        <div className={styles.colorPickers}>
                            <ColorInput
                                label="Background Color"
                                value={form.background}
                                onChange={(/** @type {string} */ v) => setForm({ ...form, background: v })}
                            />
                            <ColorInput
                                label="Text Color"
                                value={form.text}
                                onChange={(/** @type {string} */ v) => setForm({ ...form, text: v })}
                            />
                            <ColorInput
                                label="Selected Option Color"
                                value={form.selected_option}
                                onChange={(/** @type {string} */ v) => setForm({ ...form, selected_option: v })}
                            />
                        </div>

                        <div className={styles.defaultSection}>
                            {theme.default ? (
                                <span className={styles.isDefaultBadge}>✓ This is your active default theme</span>
                            ) : (
                                <button
                                    type="button"
                                    className={styles.makeDefaultBtn}
                                    onClick={handleMakeDefault}
                                >
                                    Make this theme default
                                </button>
                            )}
                        </div>

                        <div className={styles.actions}>
                            <button onClick={onClose} className={styles.cancelBtn}>Cancel</button>
                            <button onClick={handleSave} className={styles.saveBtn}>Save Changes</button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="preview-mode"
                        initial={{ opacity: 0, scale: 1.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        className={styles.previewMode}
                    >
                        <div className={styles.swatch} style={{ backgroundColor: theme.background }}>
                            <div className={styles.innerSwatch} style={{ backgroundColor: theme.selected_option }} />
                        </div>
                        <div className={styles.info}>
                            <h4>{theme.name}</h4>
                            <span>v{theme.version} {theme.default && "• Default System Theme"}</span>
                        </div>
                        {!theme.default && (
                            <button
                                className={styles.deleteBtn}
                                onClick={(/** @type {React.MouseEvent<HTMLButtonElement>} */ e) => {
                                    e.stopPropagation();
                                    removeTheme(theme._id);
                                }}
                            >
                                ✕
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/**
 * @typedef {Object} ColorInputProps
 * @property {string} label
 * @property {string} value
 * @property {function} onChange
 */

/**
 * Color input component for selecting theme colors
 * @param {ColorInputProps} props
 */
function ColorInput({ label, value, onChange }) {
    const safe_value = normalizeHex(value);

    return (
        <div className={styles.colorField}>
            <label>{label}</label>
            <div className={styles.inputWrapper}>
                <input type="color" value={safe_value} onChange={e => onChange(e.target.value)} />
                <span className={styles.hexValue}>{value.toUpperCase()}</span>
            </div>
        </div>
    );
}


/** @param {string} hex */
const normalizeHex = (hex) => {
    if (!hex) return "#000000";
    if (hex.length === 4) {
        return "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    return hex;
};