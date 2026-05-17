import Constants from "~/system/config/Constants";
import styles from "./Footer.module.css";
import LinkDeveloper from "~/views/development/components/LinkDeveloper";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>
                    © {currentYear} <strong>Client</strong> v{Constants.APP_VERSION}. All rights reserved.
                </p>
                <div className={styles.meta}>
                    Crafted with ❤️ by <LinkDeveloper className="link" developer="Ivo Kalendarov" />
                </div>
            </div>
        </footer>
    );
}   