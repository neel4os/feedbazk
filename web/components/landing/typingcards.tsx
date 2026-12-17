"use client";

import { Badge, Box, Group, Paper, Text, VisuallyHidden } from "@mantine/core";
import { IconEyeOff, IconShieldCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import classes from "./TypingCard.module.css";

const EXAMPLES = [
    { label: "Team retro", text: "The Friday standups aren’t working for us. Can we try async updates?" },
    { label: "Event feedback", text: "Great speakers, but the lunch queue took forty minutes." },
    { label: "Company poll", text: "Honestly, a four-day week would change everything for me." },
    { label: "Open discussion", text: "I think we’re avoiding a problem nobody wants to name." },
];

const TYPE_MS = 35;
const DELETE_MS = 16;
const HOLD_MS = 2600;
const GAP_MS = 450;

export function TypingCard() {
    const [index, setIndex] = useState(0);
    // start with the full first message: the server render and no-JS visitors see real text, not an empty card
    const [text, setText] = useState(EXAMPLES[0].text);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const wait = (ms: number) => new Promise<void>((resolve) => { timer = setTimeout(resolve, ms); });

        (async () => {
            let i = 0;
            await wait(HOLD_MS);
            while (!cancelled) {
                const current = EXAMPLES[i].text;
                for (let n = current.length - 1; n >= 0 && !cancelled; n--) {
                    setText(current.slice(0, n));
                    await wait(DELETE_MS);
                }
                if (cancelled) return;
                await wait(GAP_MS);

                i = (i + 1) % EXAMPLES.length;
                setIndex(i);
                const next = EXAMPLES[i].text;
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
        <Paper withBorder shadow="lg" radius="xl" p="lg">
            <Group justify="space-between" mb="sm" wrap="nowrap">
                <Badge color="gray" variant="light" leftSection={<IconEyeOff size={14} />}>
                    Anonymous · {EXAMPLES[index].label}
                </Badge>
                <Badge color="teal" variant="light" leftSection={<IconShieldCheck size={14} />}>
                    Proof valid
                </Badge>
            </Group>

            {/* the animated text is hidden from screen readers; they get the full examples below instead */}
            <Text className={classes.message} aria-hidden>
                “{text}<span className={classes.caret} />”
            </Text>
            <VisuallyHidden>
                Example anonymous messages. {EXAMPLES.map((e) => `${e.label}: ${e.text}`).join(" ")}
            </VisuallyHidden>

            <Group justify="center" gap={6} mt="md" aria-hidden>
                {EXAMPLES.map((e, i) => (
                    <Box key={e.label} className={`${classes.dot} ${i === index ? classes.dotActive : ""}`} />
                ))}
            </Group>

            <Text size="sm" c="dimmed" ta="center" mt="md">
                Every message carries a proof of membership, never a name.
            </Text>
        </Paper>
    );
}