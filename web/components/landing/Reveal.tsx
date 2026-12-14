"use client"

import { Box } from "@mantine/core";
import { ReactNode, useEffect, useRef, useState } from "react";
import classes from "./Reveal.module.css";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    io.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Box
            ref={ref}
            className={classes.root}
            data-shown={shown || undefined}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </Box>
    );
}
