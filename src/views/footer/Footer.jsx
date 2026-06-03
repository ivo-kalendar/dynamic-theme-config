import Constants from "~/system/config/Constants";
import styles from "./Footer.module.css";
import LinkDeveloper from "~/views/development/components/LinkDeveloper";
import { useGetSelectedInlineStyles } from "~/system/utils/hooks/useThemeActions.js";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const themeStyles = useGetSelectedInlineStyles();

    return (
        <footer className={styles.footer} style={themeStyles}>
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