import { render, screen } from '@testing-library/react';
import { BmbContainer } from './index';

describe('BmbContainer', () => {
  it('renders projected content with the default appearance', () => {
    render(
      <BmbContainer>
        <p>Content</p>
      </BmbContainer>,
    );

    expect(screen.getByText('Content').parentElement?.className).toBe(
      'bmb_container bmb_container-primary-container',
    );
  });

  it('hides and restores the selected appearance without unmounting children', () => {
    const content = <p>Content</p>;
    const { rerender } = render(
      <BmbContainer appearance="primary-home" isHidden>
        {content}
      </BmbContainer>,
    );
    const child = screen.getByText('Content');
    expect(child.parentElement?.className).toBe('bmb_container-hidden');

    rerender(<BmbContainer appearance="primary-home">{content}</BmbContainer>);

    expect(screen.getByText('Content')).toBe(child);
    expect(child.parentElement?.className).toBe(
      'bmb_container bmb_container-primary-home',
    );
  });
});
