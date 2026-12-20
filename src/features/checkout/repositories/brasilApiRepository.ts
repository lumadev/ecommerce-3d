import type { AddressLookupResult } from '../types/address.types';

interface BrasilApiResponse {
  street?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
}

const BRASIL_API_BASE_URL = 'https://brasilapi.com.br/api/cep/v2';

export const brasilApiRepository = {
  getByPostalCode: async (
    postalCode: string,
    signal?: AbortSignal,
  ): Promise<AddressLookupResult | undefined> => {
    const response = await fetch(`${BRASIL_API_BASE_URL}/${postalCode}`, { signal });

    if (response.status === 404) {
      return undefined;
    }

    if (!response.ok) {
      throw new Error(`BrasilAPI request failed with status ${response.status}`);
    }

    const data = (await response.json()) as BrasilApiResponse;
    if (!data.city?.trim() || !data.state?.trim()) {
      return undefined;
    }

    return {
      street: data.street?.trim() ?? '',
      neighborhood: data.neighborhood?.trim() ?? '',
      city: data.city.trim(),
      state: data.state.trim().toUpperCase(),
    };
  },
};
