import { render, screen } from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';

function Bomb() {
  throw new Error('MEOW!');
}

beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  (console.error as jest.Mock).mockRestore();
});

describe('<ErrorBoundary />', () => {
  it('renders fallback UI when child throws', () => {
    const { getByTestId } = render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.getByText(/Please refresh the page/)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Restart Game/ }),
    ).toBeInTheDocument();
    expect(getByTestId('something-wrong-image')).toBeTruthy();
  });
});
