import { render, screen, fireEvent } from '@testing-library/react';
import GameHeader from './GameHeader';

describe('<GameHeader />', () => {
  const mockOnReset = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders component', () => {
    const { getByTestId } = render(
      <GameHeader
        turns={5}
        gameWon={false}
        onReset={mockOnReset}
        isLoading={false}
      />,
    );
    expect(getByTestId('game-header')).toBeTruthy();
  });

  it('renders turns count', () => {
    render(
      <GameHeader
        turns={5}
        gameWon={false}
        onReset={mockOnReset}
        isLoading={false}
      />,
    );
    expect(screen.getByText(/Turns: 5/i)).toBeInTheDocument();
  });

  it('shows win message when gameWon is true', () => {
    render(
      <GameHeader
        turns={10}
        gameWon={true}
        onReset={mockOnReset}
        isLoading={false}
      />,
    );
    expect(screen.getByText(/You Won!/i)).toBeInTheDocument();
  });

  it('does not show win message when gameWon is false', () => {
    render(
      <GameHeader
        turns={2}
        gameWon={false}
        onReset={mockOnReset}
        isLoading={false}
      />,
    );
    expect(screen.queryByText(/You Won!/i)).toBeNull();
  });

  it('calls onReset when New Game button is clicked', () => {
    render(
      <GameHeader
        turns={1}
        gameWon={false}
        onReset={mockOnReset}
        isLoading={false}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /New Game/i }));
    expect(mockOnReset).toHaveBeenCalledTimes(1);
  });

  it('disables button when isLoading is true', () => {
    render(
      <GameHeader
        turns={0}
        gameWon={false}
        onReset={mockOnReset}
        isLoading={true}
      />,
    );
    expect(screen.getByRole('button', { name: /New Game/i })).toBeDisabled();
  });
});
