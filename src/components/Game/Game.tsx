import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import Card from '../Card/';
import styles from './Game.module.css';
import GameHeader from '../GameHeader';
import { GameCard } from '../../types';
import { useGameData } from '../../hooks/useGameData';
import { shuffle } from '../../utils';

function Game() {
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<GameCard[]>([]);
  const [turns, setTurns] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const timeoutRef = useRef(null);

  const { data: images, error, isLoading } = useGameData();

  const generateDeck = useCallback(() => {
    if (!images) return [];
    const gameCards: GameCard[] = images.flatMap((image, index) => {
      const pairId = `pair-${index}`;
      return [
        {
          id: `${image.id}-1`,
          imageData: image,
          isFlipped: false,
          isMatched: false,
          pairId,
        },
        {
          id: `${image.id}-2`,
          imageData: image,
          isFlipped: false,
          isMatched: false,
          pairId,
        },
      ];
    });
    return shuffle(gameCards);
  }, [images]);

  useEffect(() => {
    if (images) {
      setCards(generateDeck());
    }
  }, [images, generateDeck]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const resetGame = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setTurns(0);
    setGameWon(false);
    setFlippedCards([]);
    setCards(generateDeck());
  }, [generateDeck]);

  const handleCardClick = useCallback(
    (clickedCard: GameCard) => {
      if (
        clickedCard.isFlipped ||
        clickedCard.isMatched ||
        flippedCards.length >= 2
      ) {
        return;
      }

      const updatedCards = cards.map((card) =>
        card.id === clickedCard.id ? { ...card, isFlipped: true } : card,
      );
      setCards(updatedCards);

      const newFlippedCards = [
        ...flippedCards,
        { ...clickedCard, isFlipped: true },
      ];
      setFlippedCards(newFlippedCards);

      if (newFlippedCards.length === 2) {
        setTurns((prev) => prev + 1);

        if (newFlippedCards[0].pairId === newFlippedCards[1].pairId) {
          const matchedCards = updatedCards.map((card) =>
            card.pairId === newFlippedCards[0].pairId
              ? { ...card, isMatched: true }
              : card,
          );
          setCards(matchedCards);

          const totalMatched = matchedCards.filter(
            (card) => card.isMatched,
          ).length;
          if (totalMatched === cards.length) {
            setGameWon(true);
          }

          setFlippedCards([]);
        } else {
          timeoutRef.current = setTimeout(() => {
            const resetCards = updatedCards.map((card) =>
              newFlippedCards.some((fc) => fc.id === card.id)
                ? { ...card, isFlipped: false }
                : card,
            );
            setCards(resetCards);
            setFlippedCards([]);
          }, 2000);
        }
      }
    },
    [cards, flippedCards],
  );

  return (
    <main className={styles.gameContainer} role="main">
      {isLoading ? (
        <div>Loading game...</div>
      ) : error ? (
        <div>Error loading game</div>
      ) : cards && cards.length > 0 ? (
        <>
          <GameHeader
            turns={turns}
            gameWon={gameWon}
            onReset={resetGame}
            isLoading={isLoading}
          />

          <section className={styles.cardGrid}>
            {cards.map((card) => (
              <Card
                key={`${card.pairId}-${card.id}`}
                card={card}
                onCardClick={handleCardClick}
                disabled={flippedCards.length >= 2}
              />
            ))}
          </section>
        </>
      ) : (
        <div>No cards available</div>
      )}
    </main>
  );
}

export default Game;
