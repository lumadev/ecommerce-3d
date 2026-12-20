import type { AddressLookupResult } from '../types/address.types';

interface ViaCepResponse {
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  erro?: boolean;
}

const VIA_CEP_BASE_URL = 'https://viacep.com.br/ws';

export const viaCepRepository = {
  getByPostalCode: async (
    postalCode: string,
    signal?: AbortSignal,
  ): Promise<AddressLookupResult | undefined> => {
    const response = await fetch(`${VIA_CEP_BASE_URL}/${postalCode}/json/`, { signal });

    if (!response.ok) {
      throw new Error(`ViaCEP request failed with status ${response.status}`);
    }

    const data = (await response.json()) as ViaCepResponse;
    if (data.erro || !data.localidade?.trim() || !data.uf?.trim()) {
      return undefined;
    }

    return {
      street: data.logradouro?.trim() ?? '',
      neighborhood: data.bairro?.trim() ?? '',
      city: data.localidade.trim(),
      state: data.uf.trim().toUpperCase(),
    };
  },
};
