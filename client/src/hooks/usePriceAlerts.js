import { useState, useEffect, useCallback } from 'react';
import { AlertsAPI } from '../api/client';

export function usePriceAlerts(userId) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchAlerts = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await AlertsAPI.getUserAlerts(userId);
      setAlerts(data || []);
    } catch (err) {
      console.error('Erro ao carregar favoritos:', err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  const addOrUpdateAlert = async (gameId, targetPrice) => {
    if (!userId) return;
    setActionLoading(true);
    try {
      await AlertsAPI.createOrUpdate(userId, gameId, targetPrice);
      await fetchAlerts();
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Erro ao salvar alerta de preço';
      return { success: false, error: msg };
    } finally {
      setActionLoading(false);
    }
  };

  const removeAlert = async (alertId) => {
    setActionLoading(true);
    try {
      await AlertsAPI.remove(alertId);
      setAlerts((prev) => prev.filter((item) => item._id !== alertId));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Erro ao remover' };
    } finally {
      setActionLoading(false);
    }
  };

  const triggerPriceCheck = async () => {
    setActionLoading(true);
    try {
      const res = await AlertsAPI.triggerPriceCheck();
      await fetchAlerts();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const isFavorited = (gameId) => {
    return alerts.some((a) => a.game?._id === gameId || a.game?.rawgId === gameId);
  };

  const getAlertForGame = (gameId) => {
    return alerts.find((a) => a.game?._id === gameId || a.game?.rawgId === gameId);
  };

  return {
    alerts,
    loading,
    error,
    actionLoading,
    addOrUpdateAlert,
    removeAlert,
    triggerPriceCheck,
    isFavorited,
    getAlertForGame,
    refetch: fetchAlerts,
  };
}
