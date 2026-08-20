import { useState, useEffect, useCallback } from 'react';
import { FavoritesAPI } from '../api/client';

export function useFavorites(userId) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchFavorites = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await FavoritesAPI.getUserFavorites(userId);
      setFavorites(data || []);
    } catch (err) {
      console.error('Erro ao carregar favoritos:', err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const toggleFavorite = async (gameId) => {
    if (!userId) return { success: false, error: 'Usuário não identificado' };
    setActionLoading(true);
    try {
      const res = await FavoritesAPI.toggleFavorite(userId, gameId);
      await fetchFavorites();
      return { success: true, isFavorited: res.isFavorited, message: res.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Erro ao favoritar jogo';
      return { success: false, error: msg };
    } finally {
      setActionLoading(false);
    }
  };

  const isFavorited = (gameId) => {
    return favorites.some((f) => f.game?._id === gameId || f.game?.rawgId === gameId);
  };

  const getFavoriteForGame = (gameId) => {
    return favorites.find((f) => f.game?._id === gameId || f.game?.rawgId === gameId);
  };

  return {
    favorites,
    loading,
    error,
    actionLoading,
    toggleFavorite,
    isFavorited,
    getFavoriteForGame,
    refetch: fetchFavorites,
  };
}
