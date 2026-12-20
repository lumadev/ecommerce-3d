import type { AddressLookupResult } from '../types/address.types';
import { brasilApiRepository } from './brasilApiRepository';
import { viaCepRepository } from './viaCepRepository';

const isAbortedRequest = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

export const addressRepository = {
  getByPostalCode: async (
    postalCode: string,
    signal?: AbortSignal,
  ): Promise<AddressLookupResult> => {
    let completedQueries = 0;

    try {
      const viaCepAddress = await viaCepRepository.getByPostalCode(postalCode, signal);
      completedQueries += 1;
      if (viaCepAddress) return viaCepAddress;
    } catch (error) {
      if (isAbortedRequest(error) || signal?.aborted) throw error;
    }

    try {
      const brasilApiAddress = await brasilApiRepository.getByPostalCode(postalCode, signal);
      completedQueries += 1;
      if (brasilApiAddress) return brasilApiAddress;
    } catch (error) {
      if (isAbortedRequest(error) || signal?.aborted) throw error;
    }

    throw new Error(completedQueries > 0 ? 'ADDRESS_NOT_FOUND' : 'ADDRESS_LOOKUP_UNAVAILABLE');
  },
};
