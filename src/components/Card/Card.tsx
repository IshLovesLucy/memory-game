import React from 'react';
import Image from 'next/image';
import AspectRatioBox from '../AspectRatioBox/';
import styles from './Card.module.css';
import { GameCard } from '../../types';

interface CardProps {
  card: GameCard;
  onCardClick: (card: GameCard) => void;
  disabled?: boolean;
}

function Card({ card, onCardClick, disabled = false }: CardProps) {
  return (
    <div
      className={styles.cardWrap}
      onClick={() => !disabled && onCardClick(card)}
    >
      <AspectRatioBox>
        <div className={styles.cardInner}>
          {card.isFlipped ? (
            <Image
              src={card.imageData.url}
              alt="Memory card animal"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className={styles.cardInner__flipped}
              priority={true}
            />
          ) : (
            <img
              src="/imgs/icon-logo-white-optimized.svg"
              className={styles.logo}
              alt="Logo"
              width={60}
              height={60}
            />
          )}
        </div>
      </AspectRatioBox>
    </div>
  );
}

export default React.memo(Card);
