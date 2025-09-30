import useSWR from 'swr';
import { GameAnimalImage } from '../types';
import { API_BASE_URL, ANIMAL_IMAGES_LIMIT } from '../constants';

const fetcher = async (url: string): Promise<GameAnimalImage[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch animal images');
  }
  return response.json();
};

export function useGameData() {
  const API_URL = `${API_BASE_URL}v1/images/search?limit=${ANIMAL_IMAGES_LIMIT}`;

  return useSWR<GameAnimalImage[]>(API_URL, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });
}
