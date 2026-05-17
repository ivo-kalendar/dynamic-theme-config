import UserCard from "./components/UserCard";
import AddUserCard from "./components/AddUserCard";
import styles from "./UserSelect.module.css";
import { AnimatePresence } from "framer-motion";

/**
 * @param {Object} props
 * @param {User[]} props.users
 */
export default function UserSelect({ users }) {
    if (!users.length) return null

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Welcome Back</h1>
                <p className={styles.subtitle}>Please select a profile to continue</p>
            </header>

            <div className={styles.userGrid}>
                <AnimatePresence mode="popLayout" initial={false}>
                    {users.map((user) => <UserCard key={user._id} user={user} />)}
                    <AddUserCard />
                </AnimatePresence>
            </div>
        </div>
    );
}