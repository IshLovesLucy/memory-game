import styles from './GameHeader.module.css';

interface GameHeaderProps {
  turns: number;
  gameWon: boolean;
  onReset: () => void;
  isLoading: boolean;
}

function GameHeader({ turns, gameWon, onReset, isLoading }: GameHeaderProps) {
  return (
    <header
      className={styles.gameHeader}
      role="header"
      data-testid="game-header"
    >
      <p className={styles.turns}>Turns: {turns}</p>
      {gameWon && <h2 className={styles.winMessage}>🎉 YOU WON!</h2>}
      <button
        className={styles.resetButton}
        onClick={onReset}
        disabled={isLoading}
      >
        New Game
      </button>
    </header>
  );
}

export default GameHeader;
