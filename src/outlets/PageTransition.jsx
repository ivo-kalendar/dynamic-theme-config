import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useOutlet } from "react-router";

const pageVariants = {
    initial: { opacity: 0, y: 5 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

/**
 * Transition wrapper for page components to enable smooth animations between route changes.
 * @returns {import("react").JSX.Element} The animated page component.
 */
export default function PageTransition() {
    const location = useLocation();
    const element = useOutlet();

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.1, ease: "easeInOut" }}
            >
                {element}
            </motion.div>
        </AnimatePresence>
    );
};