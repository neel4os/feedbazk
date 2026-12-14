"use client";

import { Anchor, Box, Container, Group, Stack, Text } from "@mantine/core";
import { IconShieldLock } from "@tabler/icons-react";
import Link from "next/link";
import { APP_NAME, NAV_LINKS, OPEN_SOURCE_URL, ROUTES } from "../landing/config";

export function SiteFooter() {
    return (
        <Box component="footer" py="xl" style={{ borderTop: "1px solid var(--mantine-color-default-border)" }}>
            <Container size="lg">
                <Group justify="space-between" align="flex-start" gap="xl">
                    <Stack gap={6} maw={320}>
                        <Group gap={8}>
                            <IconShieldLock size={22} color="var(--mantine-color-violet-6)" />
                            <Text fw={700}>{APP_NAME}</Text>
                        </Group>
                        <Text size="sm" c="dimmed">Anonymous by math, not by policy.</Text>
                    </Stack>

                    <Group gap={48} align="flex-start">
                        <Stack gap={6}>
                            <Text fw={600} size="sm">Product</Text>
                            <Anchor component={Link} href={ROUTES.create} size="sm" c="dimmed">Create a discussion</Anchor>
                        </Stack>
                        <Stack gap={6}>
                            <Text fw={600} size="sm">Learn</Text>
                            {NAV_LINKS.map((l) => (
                                <Anchor key={l.href} component={Link} href={l.href} size="sm" c="dimmed">
                                    {l.label}
                                </Anchor>
                            ))}
                            {OPEN_SOURCE_URL && (
                                <Anchor href={OPEN_SOURCE_URL} target="_blank" rel="noopener noreferrer" size="sm" c="dimmed">
                                    Source code
                                </Anchor>
                            )}
                        </Stack>
                    </Group>
                </Group>

                <Text size="xs" c="dimmed" mt="xl">
                    © {new Date().getFullYear()} {APP_NAME}. Built on zero-knowledge proofs.
                </Text>
            </Container>
        </Box>
    );
}
