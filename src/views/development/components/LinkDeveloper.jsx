import { Link } from "react-router";
import clsx from "clsx";

/**
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} [props.developer]
 * @returns {import("react").JSX.Element}
 */
export default function LinkDeveloper({ className, developer = "Developer" }) {
    return (
        <Link
            className={clsx("link", className)}
            rel="external nofollow"
            onClick={(e) => {
                e.preventDefault();
                window.location.assign("mailto:ivokalendar@icloud.com");
            }}
            to="#"
        >
            {developer}
        </Link>
    );
}