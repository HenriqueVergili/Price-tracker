import { useState, useEffect, useCallback } from 'react';
import { RecommendationsAPI } from '../api/client';

export function useRecommendations(userId) {
  const [recommendations, setRecommendations] = useState([]);
  const [profileSummary, setProfileSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecommendations = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await RecommendationsAPI.getForUser(userId);
      setRecommendations(data.recommendations || []);
      setProfileSummary(data.profileSummary || null);
    } catch (err) {
      console.error('Erro ao carregar recomendações:', err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  return {
    recommendations,
    profileSummary,
    loading,
    error,
    refetch: fetchRecommendations,
  };
}
