"use client"

import { Box, Burger, Button, Container, Drawer, Group, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconShieldLock } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAME, NAV_LINKS, ROUTES } from "../landing/config";
import { ColorSchemeToggle } from "./ColorSchemeToggle";
import classes from "./SiteHeader.module.css";

export function SiteHeader() {
    const [opened, { toggle, close }] = useDisclosure(false);
    const pathname = usePathname();
    const onCreatePage = pathname === ROUTES.create;

    return (
        <Box component="header" className={classes.header}>
            <Container size="lg" h={64}>
                <Group h="100%" justify="space-between" wrap="nowrap">
                    <Link href={ROUTES.home} className={classes.brand}>
                        <Group gap={8} wrap="nowrap">
                            <IconShieldLock size={24} color="var(--mantine-color-violet-6)" />
                            <Text fw={700} fz="lg">{APP_NAME}</Text>
                        </Group>
                    </Link>

                    <Group gap={4} visibleFrom="sm">
                        {NAV_LINKS.map((l) => (
                            <Link key={l.href} href={l.href} className={classes.link}>
                                {l.label}
                            </Link>
                        ))}
                    </Group>

                    <Group gap="xs" wrap="nowrap">
                        {!onCreatePage && (
                            <Button component={Link} href={ROUTES.create} visibleFrom="sm">
                                Create a discussion
                            </Button>
                        )}
                        <ColorSchemeToggle />
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Toggle menu" />
                    </Group>
                </Group>
            </Container>

            <Drawer opened={opened} onClose={close} position="right" size="xs" title={APP_NAME} hiddenFrom="sm">
                <Stack gap="xs">
                    {NAV_LINKS.map((l) => (
                        <Link key={l.href} href={l.href} className={classes.link} onClick={close}>
                            {l.label}
                        </Link>
                    ))}
                    {!onCreatePage && (
                        <Button component={Link} href={ROUTES.create} onClick={close} mt="sm">
                            Create a discussion
                        </Button>
                    )}
                </Stack>
            </Drawer>
        </Box>
    );
}
