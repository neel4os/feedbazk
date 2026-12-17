"use client";

import { Stack, Text, VisuallyHidden } from "@mantine/core";
import { useEffect, useState } from "react";
import classes from "./TypedUseCases.module.css";

const WORDS = ["team retros", "open discussions", "company polls", "event feedback", "surveys"];

const TYPE_MS = 80;
const DELETE_MS = 45;
const HOLD_MS = 1800;
const GAP_MS = 350;

export function TypedUseCases() {
    // start with the full first word: the server render and no-JS visitors see real text
    const [text, setText] = useState(WORDS[0]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const wait = (ms: number) => new Promise<void>((resolve) => { timer = setTimeout(resolve, ms); });

        (async () => {
            let i = 0;
            await wait(HOLD_MS);
            while (!cancelled) {
                const current = WORDS[i];
                for (let n = current.length - 1; n >= 0 && !cancelled; n--) {
                    setText(current.slice(0, n));
                    await wait(DELETE_MS);
                }
                if (cancelled) return;
                await wait(GAP_MS);

                i = (i + 1) % WORDS.length;
                const next = WORDS[i];
                for (let n = 1; n <= next.length && !cancelled; n++) {
                    setText(next.slice(0, n));
                    await wait(TYPE_MS);
                }
                await wait(HOLD_MS);
            }
        })();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    return (
        <Stack gap={0} justify="center" h="100%" ta={{ base: "center", md: "left" }}>
            {/* the animated text is hidden from screen readers; they get the full sentence instead */}
            <Text fz={{ base: 36, sm: 52 }} fw={800} lh={1.15} c="dimmed" aria-hidden>
                Use it for
                <Text component="span" inherit c="violet" className={classes.word}>
                    {text}
                    <span className={classes.caret} />
                </Text>
            </Text>
            <VisuallyHidden>Use it for {WORDS.join(", ")}.</VisuallyHidden>
        </Stack>
    );
}