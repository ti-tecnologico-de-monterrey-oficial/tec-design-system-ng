import { fireEvent, render, screen } from '@testing-library/react';
import { BmbOverlay } from './index';

describe('BmbOverlay', () => {
  it('renders the backdrop only when active', () => {
    const { container, rerender } = render(<BmbOverlay />);
    expect(container.querySelector('.bmb_overlay')).toBeNull();

    rerender(<BmbOverlay active />);
    expect(container.querySelector('.bmb_overlay')).not.toBeNull();
  });

  it('emits the supplied uid when activated', () => {
    const onClick = jest.fn();
    render(<BmbOverlay active uid="overlay-demo" onClick={onClick} />);

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss overlay' }));
    expect(onClick).toHaveBeenCalledWith('overlay-demo');
  });

  it('reuses its generated uid when reopened', () => {
    const onClick = jest.fn();
    const { rerender } = render(<BmbOverlay active onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss overlay' }));
    rerender(<BmbOverlay onClick={onClick} />);
    rerender(<BmbOverlay active onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss overlay' }));

    const [uid] = onClick.mock.calls[0];
    expect(uid).toMatch(/^[0-9a-f-]{36}$/i);
    expect(onClick).toHaveBeenNthCalledWith(2, uid);
  });
});
