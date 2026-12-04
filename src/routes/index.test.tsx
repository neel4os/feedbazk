import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect } from 'vitest';
import { Home } from './index';

describe('Home', () => {
  it('renders', () => {
    render(<MantineProvider><Home /></MantineProvider>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});