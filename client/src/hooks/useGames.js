import { useState, useEffect, useCallback } from 'react';
import { GamesAPI } from '../api/client';

export function useGames(initialQuery = '') {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(initialQuery);
  const [totalCount, setTotalCount] = useState(0);

  const fetchGames = useCallback(async (searchTerm = '') => {
    setLoading(true);
    setError(null);
    try {
      const response = await GamesAPI.search(searchTerm);
      setGames(response.results || []);
      setTotalCount(response.count || 0);
    } catch (err) {
      console.error('Erro ao buscar jogos:', err);
      setError(err.response?.data?.message || err.message || 'Falha ao buscar jogos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchGames(query);
    }, 400); // 400ms debounce

    return () => clearTimeout(timer);
  }, [query, fetchGames]);

  return {
    games,
    loading,
    error,
    query,
    setQuery,
    totalCount,
    refetch: () => fetchGames(query),
  };
}
