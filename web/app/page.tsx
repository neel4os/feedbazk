"use client";
import { Stack, Container, Title, Button } from "@mantine/core";
import Link from "next/link";


export default function HomePage() {
  return (
    <Container size="sm" py="xl">
      <Stack>
        <Title order={1}>Feedbazk</Title>
        <Button component={Link} href="/new">Create a Discussion</Button>
        <Title order={3}>Your Discussion</Title>
      </Stack>
    </Container>
  );
}
