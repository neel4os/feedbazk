"use client"
import { Container, Paper, SimpleGrid, Text, ThemeIcon, Title } from "@mantine/core";
import { IconCalendarEvent, IconChartBar, IconMessages, IconUsers } from "@tabler/icons-react";

const CASES = [
    { icon: IconUsers, title: "Team retros", text: "Say what the team really thinks about the sprint, the process, the manager." },
    { icon: IconChartBar, title: "Company polls", text: "Whole-company votes where people answer honestly, not diplomatically." },
    { icon: IconCalendarEvent, title: "Event feedback", text: "Collect candid reviews from attendees right after the event." },
    { icon: IconMessages, title: "Open discussions", text: "Sensitive topics, suggestion boxes, communities and classrooms." },
];

export function UseCases() {
    return (
        <Container size="md" py={80}>
            <Title order={2} ta="center" fz={{ base: 28, sm: 38 }} mb={40}>One tool, any group</Title>
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                {CASES.map(({ icon: Icon, title, text }) => (
                    <Paper key={title} withBorder radius="lg" p="lg">
                        <ThemeIcon variant="light" size={40} radius="md" mb="sm"><Icon size={22} /></ThemeIcon>
                        <Title order={4}>{title}</Title>
                        <Text c="dimmed" mt={4}>{text}</Text>
                    </Paper>
                ))}
            </SimpleGrid>
        </Container>
    );
}
