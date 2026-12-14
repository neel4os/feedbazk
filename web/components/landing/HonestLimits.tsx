"use client"
import { Container, Paper, SimpleGrid, Text, Title } from "@mantine/core";
import { Reveal } from "./Reveal";

const LIMITS = [
    {
        title: "Network traces",
        text: "Your IP address and timing are visible to any web server. Use a VPN or Tor if that matters to you.",
    },
    {
        title: "Tiny groups and writing style",
        text: "If only two people know a story, the story gives you away. Proofs can’t hide what you write.",
    },
    {
        title: "A compromised device",
        text: "Malware or a shared computer can read your key. Keep it on a device you control.",
    },
];

export function HonestLimits() {
    return (
        <Container size="md" pb={80} id="limits">
            <Title order={2} ta="center" fz={{ base: 28, sm: 38 }}>What we can’t hide</Title>
            <Text ta="center" c="dimmed" mt="sm" mb={32} maw={560} mx="auto">
                Privacy tools that hide their limits aren’t worth trusting. Here are ours.
            </Text>
            <SimpleGrid cols={{ base: 1, sm: 3 }}>
                {LIMITS.map(({ title, text }, i) => (
                    <Reveal key={title} delay={i * 100}>
                        <Paper withBorder radius="lg" p="lg" h="100%">
                            <Text fw={600} mb={4}>{title}</Text>
                            <Text size="sm" c="dimmed">{text}</Text>
                        </Paper>
                    </Reveal>
                ))}
            </SimpleGrid>
        </Container>
    );
}
