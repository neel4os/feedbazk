"use client"
import { Badge, Button, Container, Group, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconBrandGithub, IconBuildingSkyscraper, IconServer, IconUserCog, IconUsersGroup } from "@tabler/icons-react";
import { OPEN_SOURCE_URL } from "./config";
import { Reveal } from "./Reveal";

const PARTIES = [
    {
        icon: IconUserCog,
        who: "The creator",
        text: "Knows who they invited. Cannot tell which member wrote or voted what.",
    },
    {
        icon: IconServer,
        who: "The server",
        text: "Verifies each proof. Learns that someone in the group spoke, never who.",
    },
    {
        icon: IconBuildingSkyscraper,
        who: "Us, the operators",
        text: "We run the server, so the same rule binds us. The data needed to unmask you never reaches us.",
    },
    {
        icon: IconUsersGroup,
        who: "Other members",
        text: "See your words and a valid-proof badge. Nothing about who you are.",
    },
];

const PILLARS = [
    { title: "Keys born in your browser", text: "Your secret is generated on your device, not handed to you by a server." },
    { title: "Proofs checked on every post", text: "No proof, no post. Membership is verified, never assumed." },
    { title: "Nothing to take on faith", text: "Anonymity comes from the math, so there is no policy for you to believe." },
];

export function ZeroTrustSection() {
    return (
        <Container size="md" py={80}>
            <Title order={2} ta="center" fz={{ base: 28, sm: 38 }}>Who do you have to trust?</Title>
            <Text ta="center" c="dimmed" mt="sm" mb={40} maw={600} mx="auto">
                Nobody. Every party in the system is treated as untrusted, including the one that built it.
            </Text>

            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                {PARTIES.map(({ icon: Icon, who, text }, i) => (
                    <Reveal key={who} delay={i * 100}>
                        <Paper withBorder radius="lg" p="lg" h="100%">
                            <Group justify="space-between" mb="sm">
                                <ThemeIcon variant="light" size={40} radius="md"><Icon size={22} /></ThemeIcon>
                                <Badge color="teal" variant="light">Can’t identify you</Badge>
                            </Group>
                            <Title order={4}>{who}</Title>
                            <Text c="dimmed" mt={4}>{text}</Text>
                        </Paper>
                    </Reveal>
                ))}
            </SimpleGrid>

            <Title order={3} ta="center" mt={64} mb="lg">Never trust. Always verify.</Title>
            <SimpleGrid cols={{ base: 1, sm: 3 }}>
                {PILLARS.map(({ title, text }, i) => (
                    <Reveal key={title} delay={i * 100}>
                        <Stack gap={4}>
                            <Text fw={600}>{title}</Text>
                            <Text size="sm" c="dimmed">{text}</Text>
                        </Stack>
                    </Reveal>
                ))}
            </SimpleGrid>

            {OPEN_SOURCE_URL && (
                <Group justify="center" mt="xl">
                    <Button
                        variant="default"
                        component="a"
                        href={OPEN_SOURCE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        leftSection={<IconBrandGithub size={18} />}
                    >
                        Read the source
                    </Button>
                </Group>
            )}
        </Container>
    );
}
