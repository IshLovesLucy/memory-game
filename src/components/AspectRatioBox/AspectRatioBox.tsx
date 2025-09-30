import styles from './AspectRatioBox.module.css';
import { AspectRatioBoxProps } from '../../types';

function AspectRatioBox({
  children,
  ratio,
  className = '',
}: AspectRatioBoxProps) {
  const paddingTop = ratio ? `${ratio * 100}%` : '100%';

  return (
    <div
      className={`${styles['aspect-ratio-box']} ${className}`.trim()}
      style={{ paddingTop }}
    >
      <div className={styles['aspect-ratio-box__body']}>{children}</div>
    </div>
  );
}

export default AspectRatioBox;
