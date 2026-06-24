/**
 * BaaraLink – useFetch
 * Hook générique pour charger des données depuis l'API avec état loading/error.
 *
 * Usage :
 *   const { data, loading, error, refetch } = useFetch(() => fetchProfiles({ page_size: 6 }));
 */
import { useState, useEffect, useCallback, useRef } from "react";
import { ApiError } from "./api";

export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
): FetchState<T> {
  const [data, setData]     = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState<string | null>(null);
  const counter = useRef(0);

  const run = useCallback(async () => {
    const id = ++counter.current;
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      if (id === counter.current) setData(result);
    } catch (err) {
      if (id === counter.current) {
        setError(err instanceof ApiError ? err.detail : "Erreur de chargement.");
      }
    } finally {
      if (id === counter.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { run(); }, [run]);

  return { data, loading, error, refetch: run };
}
