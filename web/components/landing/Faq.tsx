"use client" // Accordion.Item (dot-notation compound components) only works in client components

import { Accordion, Container, Title } from "@mantine/core";

const FAQ = [
    {
        q: "Can the creator see who said what?",
        a: "No. The creator invites people, but posts carry only a proof of membership, not an identity.",
    },
    {
        q: "What is a zero-knowledge proof, in one line?",
        a: "A way to prove “I’m on the invited list” without revealing which person you are.",
    },
    {
        q: "Do members need an account?",
        a: "No. Members join with a key generated in their own browser.",
    },
    {
        q: "What if I clear my browser data or switch device?",
        a: "Your key lives in your browser, so back it up. Nobody, including us, can recover it for you.",
    },
    {
        q: "Why at least 3 members?",
        a: "Anonymity needs a crowd. With fewer people, the answer would be easy to guess.",
    },
];

export function Faq() {
    return (
        <Container size="sm" pb={80} id="faq">
            <Title order={2} ta="center" fz={{ base: 28, sm: 38 }} mb={32}>Questions</Title>
            <Accordion variant="separated" radius="md">
                {FAQ.map(({ q, a }) => (
                    <Accordion.Item key={q} value={q}>
                        <Accordion.Control>{q}</Accordion.Control>
                        <Accordion.Panel>{a}</Accordion.Panel>
                    </Accordion.Item>
                ))}
            </Accordion>
        </Container>
    );
}
