import { render, screen, fireEvent, act } from '@testing-library/react';
import Game from './Game';
import { useGameData } from '../../hooks/useGameData';

// Mock child components
jest.mock('../Card', () => (props: any) => (
  <div data-testid="card" onClick={() => props.onCardClick(props.card)}>
    {props.card.isFlipped ? 'Flipped' : 'Back'}
  </div>
));
jest.mock('../GameHeader', () => (props: any) => (
  <div>
    <span>Turns: {props.turns}</span>
    {props.gameWon && <span>You Won!</span>}
    <button onClick={props.onReset} disabled={props.isLoading}>
      New Game
    </button>
  </div>
));

// Mock hook
jest.mock('../../hooks/useGameData');

const mockUseGameData = useGameData as jest.Mock;

const sampleImages = [
  { id: 'a', url: '/a.jpg', width: 100, height: 100 },
  { id: 'b', url: '/b.jpg', width: 100, height: 100 },
];

describe('<Game />', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('States: ', () => {
    it('renders loading state', () => {
      mockUseGameData.mockReturnValue({
        data: null,
        error: null,
        isLoading: true,
      });
      render(<Game />);
      expect(screen.getByText(/Loading game/i)).toBeInTheDocument();
    });

    it('renders error state', () => {
      mockUseGameData.mockReturnValue({
        data: null,
        error: new Error('fail'),
        isLoading: false,
      });
      render(<Game />);
      expect(screen.getByText(/Error loading game/i)).toBeInTheDocument();
    });

    it('renders no cards available state', () => {
      mockUseGameData.mockReturnValue({
        data: [],
        error: null,
        isLoading: false,
      });
      render(<Game />);
      expect(screen.getByText(/No cards available/i)).toBeInTheDocument();
    });
  });

  it('renders cards when data is available', () => {
    mockUseGameData.mockReturnValue({
      data: sampleImages,
      error: null,
      isLoading: false,
    });
    render(<Game />);
    expect(screen.getAllByTestId('card').length).toBeGreaterThan(0);
  });

  it('increments turns after two mismatched flips', () => {
    jest.useFakeTimers();
    mockUseGameData.mockReturnValue({
      data: sampleImages,
      error: null,
      isLoading: false,
    });

    render(<Game />);

    const cards = screen.getAllByTestId('card');
    fireEvent.click(cards[0]);
    fireEvent.click(cards[1]);

    act(() => {
      jest.runAllTimers();
    });

    expect(screen.getByText(/Turns: 1/)).toBeInTheDocument();
    jest.useRealTimers();
  });

  it('shows "You Won!" when all pairs are matched', () => {
    mockUseGameData.mockReturnValue({
      data: [{ id: 'x', url: '/x.jpg', width: 100, height: 100 }],
      error: null,
      isLoading: false,
    });
    render(<Game />);

    const cards = screen.getAllByTestId('card');
    fireEvent.click(cards[0]);
    fireEvent.click(cards[1]);

    expect(screen.getByText(/You Won!/)).toBeInTheDocument();
  });

  it('resets game when "New Game" is clicked', () => {
    mockUseGameData.mockReturnValue({
      data: sampleImages,
      error: null,
      isLoading: false,
    });
    render(<Game />);
    fireEvent.click(screen.getByRole('button', { name: /New Game/i }));
    expect(screen.getByText(/Turns: 0/)).toBeInTheDocument();
  });
});
