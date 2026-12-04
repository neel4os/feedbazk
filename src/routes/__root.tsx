import { createRootRoute, Outlet } from '@tanstack/react-router';
import { AppShell, Title } from '@mantine/core';

export const Route = createRootRoute({
  component: () => (
    <AppShell header={{ height: 56 }} padding="md">
      <AppShell.Header p="md"><Title order={4}>My App</Title></AppShell.Header>
      <AppShell.Main><Outlet /></AppShell.Main>
    </AppShell>
  ),
});