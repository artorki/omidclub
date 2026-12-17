import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App integration smoke test', () => {
  it('renders brand header, hero headline, and primary navigation in RTL', async () => {
    render(<App />);

    expect(screen.getAllByText('باشگاه امید').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /جایی برای تجربه جدی هنر/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'ناوبری اصلی' })).toBeInTheDocument();
  });
});
