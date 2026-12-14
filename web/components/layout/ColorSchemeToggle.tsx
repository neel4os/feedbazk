"use client"

import { ActionIcon, Box, useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

export function ColorSchemeToggle() {
    const { setColorScheme } = useMantineColorScheme();
    const computed = useComputedColorScheme("light", { getInitialValueInEffect: true });

    return (
        <ActionIcon
            variant="default"
            size="lg"
            aria-label="Toggle color scheme"
            onClick={() => setColorScheme(computed === "light" ? "dark" : "light")}
        >
            {/* lightHidden / darkHidden avoid a hydration flash */}
            <Box component="span" darkHidden><IconMoon size={18} /></Box>
            <Box component="span" lightHidden><IconSun size={18} /></Box>
        </ActionIcon>
    );
}
