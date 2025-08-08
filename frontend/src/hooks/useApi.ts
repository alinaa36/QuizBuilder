import { useState, useEffect } from 'react';

type ApiCallParams = {
  page?: number;
  limit?: number;
  query?: Record<string, any>;
  body?: any;
  id?: string | number;
};

type ApiCallFunction<T> = (params: ApiCallParams) => Promise<T>;

interface UseApiParams {
  page?: number;
  limit?: number;
  query?: Record<string, any>;
  autoExecute?: boolean;
}

interface ExecuteParams {
  method?: 'GET' | 'POST' | 'DELETE';
  body?: any;
  customParams?: Partial<ApiCallParams>;
  overrideQuery?: Record<string, any> | null;
  id?: string | number;
  file?: File | null;
}

export function useApi<T>(
  apiCall: ApiCallFunction<T>,
  initialParams: UseApiParams = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [page, setPage] = useState(initialParams.page || 1);
  const [limit, setLimit] = useState(initialParams.limit || 3);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState<Record<string, any>>(initialParams.query || {});
  const [autoExecute, setAutoExecute] = useState(initialParams.autoExecute !== false);

  const execute = async ({
  method = 'GET',
  body = null,
  customParams = {},
  overrideQuery = null,
  id = undefined,
  file = null,
}: ExecuteParams = {}) => {
  setLoading(true);
  setError(null);

  try {
    const finalQuery = overrideQuery ?? query;

    const response = await apiCall({
      ...(method === 'GET' && { page, limit, query: finalQuery }),
      ...(method === 'POST' && { body, page, limit, query: finalQuery }),
      ...(method === 'DELETE' && { id }),
      ...customParams,
      ...(id && { id }),
    });

    setData(response as T);

    const total = (response as any)?.meta?.total;
    if (total) {
      setTotalPages(Math.ceil(total / limit));
    }
  } catch (err) {
    setError(err as Error);
    return null;
  } finally {
    setLoading(false);
  }
};

  const changePage = (newPage: number) => {
    setPage(newPage);
  };

  useEffect(() => {
    if (autoExecute) {
      execute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return {
    data,
    loading,
    error,
    execute,
    page,
    setPage,
    limit,
    setLimit,
    totalPages,
    changePage,
    query,
    setQuery,
  };
}
