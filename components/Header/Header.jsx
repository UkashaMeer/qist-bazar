"use client"
import { useEffect, useState } from "react"
import { DesktopHeader } from "./DesktopHeader"
import { MobileHeader } from "./MobileHeader"

export const Header = () => {
    const [isLargeScreen, setIsLargeScreen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsLargeScreen(window.innerWidth > 1150);
        };

        // Run once on mount
        handleResize();

        // Update on resize
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return isLargeScreen ? <DesktopHeader /> : <MobileHeader />;
};
