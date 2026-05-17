import { motion } from "framer-motion";
import styles from "./AddConfigCard.module.css";
import { useAddNewTheme } from "~/system/utils/hooks/useThemeActions";

export default function AddConfigCard() {
    const addNewTheme = useAddNewTheme();

    return (
        <motion.div
            layout
            transition={{ duration: 0.2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ y: -4 }}
            className={styles.addCard}
            onClick={addNewTheme}
        >
            <div className={styles.plusIcon}>+</div>
            <span className={styles.label}>Add New Theme</span>
        </motion.div>
    );
}