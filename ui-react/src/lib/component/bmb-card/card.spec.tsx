import { render, screen } from '@testing-library/react';
import { BmbCard, BmbCardContent, BmbCardFooter, BmbCardHeader } from './index';

it('uses the Angular defaults for the card and its sections', () => {
  render(
    <BmbCard>
      <BmbCardHeader>Header</BmbCardHeader>
      <BmbCardContent>Content</BmbCardContent>
      <BmbCardFooter>Footer</BmbCardFooter>
    </BmbCard>,
  );

  const content = screen.getByText('Content');
  expect(content.parentElement?.className).toBe(
    'bmb_card bmb_radius-m bmb_margin-m bmb_card-type-normal',
  );
  expect(content.className).toBe('bmb_card-content bmb_padding-m');
  expect(screen.getByText('Header').className).toBe(
    'bmb_card-header bmb_padding-m',
  );
  expect(screen.getByText('Footer').className).toBe(
    'bmb_card-footer bmb_padding-m',
  );
});

it('applies a custom margin, corner radius and border color', () => {
  render(
    <BmbCard
      margin={['s', 'l']}
      borderRadius={['m', 'l']}
      borderColor="contrasts-100"
    >
      Card
    </BmbCard>,
  );

  const { style } = screen.getByText('Card');
  expect(style.margin).toBe('var(--bmb-radius-s) var(--bmb-radius-l)');
  expect(style.borderRadius).toBe('var(--bmb-radius-m) var(--bmb-radius-l)');
  expect(style.borderColor).toBe('var(--general-contrasts-100)');
});

it('renders the card parts with their native elements and shared styles', () => {
  render(
    <BmbCard type="primary" boxShadowStyle="box-shadow-4">
      <BmbCardHeader padding="s">Header</BmbCardHeader>
      <BmbCardContent setBorderRadius colorBackground="contrasts-5">
        Content
      </BmbCardContent>
      <BmbCardFooter padding="xl">Footer</BmbCardFooter>
    </BmbCard>,
  );

  expect(screen.getByText('Header').tagName).toBe('HEADER');
  expect(screen.getByText('Footer').tagName).toBe('FOOTER');
  expect(screen.getByText('Content').className).toContain(
    'bmb_card-content-with-radius',
  );
  expect(screen.getByText('Content').parentElement?.className).toContain(
    'bmb_card-type-primary bmb_card-box-shadow-4',
  );
});
