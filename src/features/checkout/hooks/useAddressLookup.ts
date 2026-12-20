import { useEffect, useState } from 'react';
import { addressRepository } from '../repositories/addressRepository';
import type { AddressLookupResult } from '../types/address.types';

const POSTAL_CODE_LENGTH = 8;
const LOOKUP_DEBOUNCE_MS = 500;

const isAbortedRequest = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

export const useAddressLookup = (
  postalCode: string,
  onAddressFound: (address: AddressLookupResult) => void,
) => {
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<string>();

  useEffect(() => {
    const normalizedPostalCode = postalCode.replace(/\D/g, '');
    setNotice(undefined);

    if (normalizedPostalCode.length !== POSTAL_CODE_LENGTH) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      try {
        const address = await addressRepository.getByPostalCode(
          normalizedPostalCode,
          controller.signal,
        );
        if (!controller.signal.aborted) {
          onAddressFound(address);
        }
      } catch (lookupError) {
        if (controller.signal.aborted || isAbortedRequest(lookupError)) return;

        setNotice('Endereço não preenchido automaticamente. Complete os dados abaixo.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, LOOKUP_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [onAddressFound, postalCode]);

  return { isLoading, notice };
};
