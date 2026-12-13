import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CallShop } from '../components/site';

afterEach(cleanup);

describe('Shop call controls', () => {
  it('connects the default call control to the number supplied on the business card', () => {
    render(<CallShop />);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'tel:+13162236590');
  });

  it('keeps custom call controls connected to the same business number', () => {
    render(<CallShop className="call-dark">Let’s talk about your car</CallShop>);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'tel:+13162236590');
  });
});