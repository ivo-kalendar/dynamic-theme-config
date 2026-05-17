import { motion, AnimatePresence } from "framer-motion";
import ThemeCard from "./components/ThemeCard";
import styles from "./ThemeSelect.module.css";
import InfoPopup from "./components/InfoPopup";
import { useGlobalState } from "~/system/utils/hooks/useGlobal";

export default function ThemeSelect() {
    const { themes } = useGlobalState()

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Appearance</h1>
                <p className={styles.subtitle}>Customize your interface with a theme</p>
            </header>

            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.themeGrid}>
                {themes.map((theme) => <ThemeCard key={theme._id} theme={theme} />)}
            </motion.main>

            <AnimatePresence>
                <InfoPopup />
            </AnimatePresence>
        </div>
    );
}