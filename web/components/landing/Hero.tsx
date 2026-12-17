"use client";

import { Badge, Box, Button, Container, Group, Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { IconArrowRight, IconEyeOff, IconKey, IconShieldCheck } from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "./config";
import classes from "./Hero.module.css";
import { TypingCard } from "./typingcards";
import { TypedUseCases } from "./TypedUseCases";

export function Hero() {
    return (
        <Box className={classes.root}>
            <Box className={classes.glow} aria-hidden />
            <Container size="lg" pos="relative">
                <SimpleGrid cols={{ base: 1, md: 2 }} spacing={48} verticalSpacing={48}>
                    <Stack gap="lg" justify="center" ta={{ base: "center", md: "left" }} className={classes.copy}>
                        <Badge
                            variant="light"
                            size="lg"
                            leftSection={<IconShieldCheck size={14} />}
                            className={`${classes.rise}`}
                        >
                            Zero trust · Zero knowledge
                        </Badge>

                        <Title order={1} fz={{ base: 40, sm: 60 }} lh={1.05}>
                            <span className={`${classes.line} ${classes.rise} ${classes.d1}`}>Trust no one.</span>
                            <Text
                                component="span"
                                inherit
                                variant="gradient"
                                gradient={{ from: "violet", to: "cyan" }}
                                className={`${classes.line} ${classes.rise} ${classes.d2}`}
                            >
                                Not even us.
                            </Text>
                        </Title>

                        <Text size="xl" c="dimmed" maw={540} className={`${classes.rise} ${classes.d3}`}>
                            Feedback, polls and discussions where only invited people can speak, and nobody, not the
                            creator, not the server, not us, can tell who said what.
                        </Text>

                        <Group className={`${classes.rise} ${classes.d4}`}>
                            <Button
                                size="lg"
                                component={Link}
                                href={ROUTES.create}
                                rightSection={<IconArrowRight size={18} />}
                            >
                                Create a discussion
                            </Button>
                            <Button size="lg" variant="default" component="a" href="#how-it-works">
                                How it works
                            </Button>
                        </Group>

                        <Group gap="xs" c="dimmed" className={`${classes.rise} ${classes.d4}`}>
                            <IconKey size={16} />
                            <Text size="sm">Your key is created in your browser and never leaves it.</Text>
                        </Group>
                    </Stack>
                    <Box className={`${classes.rise} ${classes.d3}`}>
                        <TypedUseCases />
                    </Box>
                    {/* <Paper withBorder shadow="lg" radius="xl" p="lg" className={classes.float}>
                        <Group justify="space-between" mb="xs">
                            <Badge color="gray" variant="light" leftSection={<IconEyeOff size={14} />}>
                                Author hidden
                            </Badge>
                            <Badge color="teal" variant="light" leftSection={<IconShieldCheck size={14} />}>
                                Proof valid
                            </Badge>
                        </Group>
                        <Text mb="md">“The Friday standups aren’t working for us. Can we try async updates?”</Text>
                        <MerkleViz />
                        <TypingCard />       
                        <Text size="sm" c="dimmed" ta="center" mt="xs">
                            Any member could be the author. The proof looks identical for each.
                        </Text>
                    </Paper> */}
                </SimpleGrid>
            </Container>
        </Box>
    )
}
