import { render, screen } from '@testing-library/react';
import { BmbCard, BmbCardContent, BmbCardFooter, BmbCardHeader } from './index';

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
