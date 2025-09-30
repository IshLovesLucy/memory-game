import { Component, ReactNode } from 'react';
import Image from 'next/image';
import styles from './ErrorBoundary.module.css';

interface ErrorInfo {
  componentStack: string;
}
interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Game error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.errorContainer}>
          <Image
            src="/imgs/img-something-went-wrong.webp"
            alt="Error illustration"
            width={675}
            height={450}
            className={styles.errorImg}
            data-testId="something-wrong-image"
          />
          <p className={styles.errorMessage}>
            Please refresh the page to restart the game.
          </p>
          <button
            className={styles.restartButton}
            onClick={() => window.location.reload()}
          >
            Restart Game 🐅
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
