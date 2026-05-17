import { useEffect } from "react";
import { useResetApp } from "~/system/utils/hooks/useGlobal";
import { Development } from "~/views/development/Development";

export default function DevelopmentRoute() {
    const resetApp = useResetApp();
    useEffect(() => {
        resetApp();
    }, []);
    
    return <Development />;
}