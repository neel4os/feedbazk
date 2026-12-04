import { createFileRoute } from '@tanstack/react-router';
import { Button, Text } from '@mantine/core';

export const Route = createFileRoute('/')({ component: Home });

export function Home() {
  return (<><Text>Hello</Text><Button>Click</Button></>);
}