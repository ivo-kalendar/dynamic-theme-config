import { motion } from "framer-motion";
import styles from "./AddUserCard.module.css";
import { useAddNewUser } from "~/system/utils/hooks/useUserActions";

export default function AddUserCard() {
    const addNewUser = useAddNewUser();

    return (
        <motion.div
            layout
            transition={{
                // layout: { duration: 0.4, ease: "backInOut" },
                duration: 0.2
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={styles.addCard}
            onClick={addNewUser}
        >
            <div className={styles.plusIcon}>+</div>
            <span className={styles.label}>Create New User</span>
        </motion.div>
    );
}