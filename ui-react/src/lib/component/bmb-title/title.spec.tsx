import { render, screen } from '@testing-library/react';
import { BmbTitle } from './index';

describe('BmbTitle', () => {
  it('renders the title and subtitle with Angular defaults', () => {
    render(<BmbTitle componentTitle="Title" subtitle="Subtitle" />);

    const title = screen.getByRole('heading', { level: 2, name: 'Title' });
    const subtitle = screen.getByRole('heading', {
      level: 3,
      name: 'Subtitle',
    });

    expect(title.className).toBe(
      'bmb_title-wrapper-title bmb_title-wrapper-title-5 bmb_title-wrapper-title-600',
    );
    expect(subtitle.className).toBe(
      'bmb_title-wrapper-subtitle bmb_title-wrapper-subtitle-3 bmb_title-wrapper-subtitle-400',
    );
  });

  it('omits empty title and subtitle headings', () => {
    render(<BmbTitle componentTitle="" subtitle="" />);

    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('applies the requested sizes, weights, and centered classes', () => {
    render(
      <BmbTitle
        componentTitle="Centered title"
        titleSize="8"
        titleFontWeight="700"
        subtitle="Centered subtitle"
        subtitleSize="4"
        subtitleFontWeight="300"
        isCenterContent
      />,
    );

    const titleClasses = screen
      .getByRole('heading', { level: 2 })
      .className.split(' ');
    const subtitleClasses = screen
      .getByRole('heading', { level: 3 })
      .className.split(' ');

    expect(titleClasses).toEqual(
      expect.arrayContaining([
        'bmb_title-wrapper-title-8',
        'bmb_title-wrapper-title-700',
        'bmb_title-wrapper-title-centered',
      ]),
    );
    expect(subtitleClasses).toEqual(
      expect.arrayContaining([
        'bmb_title-wrapper-subtitle-4',
        'bmb_title-wrapper-subtitle-300',
        'bmb_title-wrapper-subtitle-centered',
      ]),
    );
  });
});
