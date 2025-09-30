import Head from 'next/head';
import Game from '../src/components/Game/';
import ErrorBoundary from '../src/components/ErrorBoundary/';

function Home() {
  return (
    <>
      <Head>
        <title>Memory Matching Game</title>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta
          name="description"
          content="A modern React/Next.js memory matching game built with TypeScript."
        />
      </Head>
      <ErrorBoundary>
        <Game />
      </ErrorBoundary>
    </>
  );
}

export default Home;
