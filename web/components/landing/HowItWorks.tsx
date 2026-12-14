"use client"
import { Box, Container, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconKey, IconMessageCircle, IconUsersGroup } from "@tabler/icons-react";

const STEPS = [
    {
        icon: IconUsersGroup,
        title: "1. Create a discussion",
        text: "Verify your email once, name the discussion, and invite 3 to 50 people. Always a crowd to hide in.",
    },
    {
        icon: IconKey,
        title: "2. Members join with a key",
        text: "Each invitee joins from their own browser. Their secret never leaves their device.",
    },
    {
        icon: IconMessageCircle,
        title: "3. Speak freely",
        text: "Post feedback, vote in polls, reply in threads. A proof shows you’re a member, never which one.",
    },
];

export function HowItWorks() {
    return (
        <Box id="how-it-works" bg="var(--mantine-color-default-hover)" py={80}>
            <Container size="md">
                <Title order={2} ta="center" fz={{ base: 28, sm: 38 }} mb={40}>How it works</Title>
                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
                    {STEPS.map(({ icon: Icon, title, text }) => (
                        <Stack key={title} gap="xs">
                            <ThemeIcon size={48} radius="md" variant="light">
                                <Icon size={26} />
                            </ThemeIcon>
                            <Title order={4}>{title}</Title>
                            <Text c="dimmed">{text}</Text>
                        </Stack>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
