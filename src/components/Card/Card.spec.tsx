import { render, screen, fireEvent } from '@testing-library/react';
import Card from './Card';
import { GameCard } from '../../types';
import { ImageProps } from 'next/image';

// Mock next/image so it acts like a plain <img>
jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: Partial<ImageProps>) {
    // remove Next.js-only props like "fill" to avoid warnings
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, ...rest } = props;

    return <img src={src as string} alt={alt} {...rest} />;
  };
});

const baseCard: GameCard = {
  id: '1',
  imageData: { url: '/test.jpg', id: 'img1', width: 100, height: 100 },
  isFlipped: false,
  isMatched: false,
  pairId: 'pair-1',
};

describe('<Card />', () => {
  it('renders default logo when card is not flipped', () => {
    render(<Card card={baseCard} onCardClick={jest.fn()} />);

    expect(screen.getByRole('img', { name: /Logo/i })).toBeInTheDocument();
  });

  it('renders animal image when card is flipped', () => {
    const flippedCard = { ...baseCard, isFlipped: true };
    render(<Card card={flippedCard} onCardClick={jest.fn()} />);

    expect(
      screen.getByRole('img', { name: /Memory card animal/i }),
    ).toBeInTheDocument();
  });

  it('clicking a card calls onCardClick', () => {
    const handleClick = jest.fn();
    render(<Card card={baseCard} onCardClick={handleClick} />);

    const wrapper = screen.getByRole('img', { name: /Logo/i }).closest('div')!;
    fireEvent.click(wrapper);

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(baseCard);
  });
});
