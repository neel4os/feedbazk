"use client";

import { Badge, Button, Container, Group, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconArrowLeft, IconTools } from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "../../../components/landing/config";

export function ComingSoonView() {
    return (
        <Container size="xs" py={{ base: 64, sm: 112 }}>
            <Stack align="center" ta="center" gap="md">
                <ThemeIcon size={72} radius="xl" variant="light">
                    <IconTools size={36} />
                </ThemeIcon>

                <Badge variant="light" size="lg">Work in progress</Badge>

                <Title order={1} fz={{ base: 30, sm: 40 }}>We’re still building this</Title>

                <Text c="dimmed" size="lg">
                    Creating a discussion isn’t open yet. The zero-knowledge part has to be right before anyone
                    trusts it with honest feedback, so we’re not rushing it.
                </Text>

                <Group justify="center" mt="sm">
                    <Button component={Link} href={ROUTES.home} leftSection={<IconArrowLeft size={18} />}>
                        Back to home
                    </Button>
                    <Button component={Link} href="/#how-it-works" variant="default">
                        See how it will work
                    </Button>
                </Group>
            </Stack>
        </Container>
    );
}
