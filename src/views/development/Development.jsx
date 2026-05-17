
import clsx from "clsx";
import styles from "./Development.module.css";
import LinkDeveloper from "./components/LinkDeveloper";

export function Development() {
    return (
        <div className={clsx(styles.devContainer)}>
            <div className={styles.contentWrapper}>
                <span className={clsx(styles.badge, "animate-fade")}>
                    Work in Progress
                </span>
                
                <h1 className={styles.title}>Coming Soon!</h1>
                
                <p className={styles.description}>
                    <span>We're crafting something amazing.</span>
                    <br />
                    <span>Stay tuned for an awesome experience!</span>
                </p>

                <div className={styles.footer}>
                    <h2>
                        Contact <LinkDeveloper /> for support.
                    </h2>
                </div>
            </div>
        </div>
    );
}