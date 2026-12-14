"use client";

import { Button, Container, Paper, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";
import { ROUTES } from "./config";

export function CtaBanner() {
    return (
        <Container size="md" pb={96}>
            <Paper radius="xl" p={{ base: "xl", sm: 48 }} bg="var(--mantine-color-violet-filled)" c="white">
                <Stack align="center" ta="center" gap="md">
                    <Title order={2} fz={{ base: 26, sm: 36 }}>Ready to hear the truth?</Title>
                    <Text maw={520} opacity={0.9}>
                        Create a discussion in under a minute and send the invite to your group.
                    </Text>
                    <Button size="lg" color="white" c="violet" component={Link} href={ROUTES.create}>
                        Create a discussion
                    </Button>
                </Stack>
            </Paper>
        </Container>
    );
}
