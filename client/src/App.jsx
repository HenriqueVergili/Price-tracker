import React, { useState, useEffect } from 'react';
import { UserAPI } from './api/client';
import { useGames } from './hooks/useGames';
import { usePriceAlerts } from './hooks/usePriceAlerts';
import { useFavorites } from './hooks/useFavorites';
import { useRecommendations } from './hooks/useRecommendations';
import { Header } from './components/common/Header';
import { PriceAlertModal } from './components/PriceAlertModal/PriceAlertModal';
import { LoginModal } from './components/LoginModal/LoginModal';
import { ThemeSwitcher } from './components/ThemeSwitcher/ThemeSwitcher';
import { ThemeBanner } from './components/ThemeSwitcher/ThemeBanner';
import { HomePage } from './pages/HomePage';
import { WishlistPage } from './pages/WishlistPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const [currentUser, setCurrentUser] = useState(null);
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('price_tracker_theme');
    if (!saved || saved === 'default') return 're1';
    return saved;
  });
  const [modalState, setModalState] = useState({ isOpen: false, game: null, alert: null });
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Aplica o tema selecionado no elemento HTML raiz
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('price_tracker_theme', currentTheme);
  }, [currentTheme]);

  const handleSelectTheme = (themeId) => {
    setCurrentTheme(themeId);
    showToast(`Tema alterado com sucesso!`);
  };

  // Carrega usuário salvo no localStorage ou recorre ao padrão
  useEffect(() => {
    const saved = localStorage.getItem('price_tracker_user');
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
        return;
      } catch {}
    }

    UserAPI.getDefaultUser()
      .then((user) => {
        setCurrentUser(user);
        localStorage.setItem('price_tracker_user', JSON.stringify(user));
      })
      .catch((err) => console.error('Erro ao carregar usuário:', err));
  }, []);

  const handleLogin = async (email, name) => {
    try {
      const user = await UserAPI.loginOrCreate(email, name);
      setCurrentUser(user);
      localStorage.setItem('price_tracker_user', JSON.stringify(user));
      showToast(`Bem-vindo, ${user.name}! Alertas serão enviados para ${user.email}.`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Erro ao realizar login', 'error');
      throw err;
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem('price_tracker_user');
    const defaultUser = await UserAPI.getDefaultUser();
    setCurrentUser(defaultUser);
    localStorage.setItem('price_tracker_user', JSON.stringify(defaultUser));
    setIsLoginOpen(false);
    showToast('Você saiu da sua conta.');
  };

  // Custom Hooks
  const gamesHook = useGames();
  const alertsHook = usePriceAlerts(currentUser?._id);
  const favoritesHook = useFavorites(currentUser?._id);
  const recommendationsHook = useRecommendations(currentUser?._id);

  // Toast feedback helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleOpenAlertModal = (game, alert = null) => {
    setModalState({
      isOpen: true,
      game,
      alert: alert || alertsHook.getAlertForGame(game._id) || null,
    });
  };

  const handleToggleFavorite = async (game) => {
    const res = await favoritesHook.toggleFavorite(game._id);
    if (res.success) {
      showToast(res.message || (res.isFavorited ? `"${game.name}" adicionado aos favoritos!` : `"${game.name}" removido dos favoritos.`));
      // Recalibra recomendações imediatamente com os novos gostos
      recommendationsHook.refetch();
    } else {
      showToast(res.error || 'Erro ao favoritar jogo', 'error');
    }
  };

  const handleSaveAlert = async (game, targetPrice) => {
    const res = await alertsHook.addOrUpdateAlert(game._id, targetPrice);
    if (res.success) {
      showToast(`Alerta para "${game.name}" configurado para R$ ${targetPrice.toFixed(2)}!`);
      setModalState({ isOpen: false, game: null, alert: null });
      recommendationsHook.refetch();
    } else {
      showToast(res.error || 'Falha ao salvar alerta', 'error');
    }
  };

  const handleRemoveAlert = async (alertId) => {
    const res = await alertsHook.removeAlert(alertId);
    if (res.success) {
      showToast('Alerta de preço removido');
      recommendationsHook.refetch();
    } else {
      showToast(res.error, 'error');
    }
  };

  const handleSimulateCronCheck = async () => {
    const res = await alertsHook.triggerPriceCheck();
    if (res.success) {
      showToast(
        `Cron Executado! ${res.data?.totalChecked || 0} verificados, ${res.data?.alertsTriggered || 0} dispararam e-mail.`
      );
      recommendationsHook.refetch();
    } else {
      showToast(res.error || 'Erro ao executar verificação', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={currentUser}
        onSimulateCheck={handleSimulateCronCheck}
        isChecking={alertsHook.actionLoading}
        onOpenLoginModal={() => setIsLoginOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Retro In-game HUD Banner */}
        <ThemeBanner currentTheme={currentTheme} />

        {activeTab === 'explore' && (
          <HomePage
            games={gamesHook.games}
            loading={gamesHook.loading}
            error={gamesHook.error}
            query={gamesHook.query}
            setQuery={gamesHook.setQuery}
            alertsHook={alertsHook}
            favoritesHook={favoritesHook}
            onOpenAlertModal={handleOpenAlertModal}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'wishlist' && (
          <WishlistPage
            alerts={alertsHook.alerts}
            favorites={favoritesHook.favorites}
            loading={alertsHook.loading || favoritesHook.loading}
            onRemoveAlert={handleRemoveAlert}
            onToggleFavorite={handleToggleFavorite}
            onOpenAlertModal={handleOpenAlertModal}
            onTriggerCheck={handleSimulateCronCheck}
            actionLoading={alertsHook.actionLoading}
          />
        )}

        {activeTab === 'recommendations' && (
          <RecommendationsPage
            recommendations={recommendationsHook.recommendations}
            profileSummary={recommendationsHook.profileSummary}
            loading={recommendationsHook.loading}
            favoritesHook={favoritesHook}
            alertsHook={alertsHook}
            onToggleFavorite={handleToggleFavorite}
            onOpenAlertModal={handleOpenAlertModal}
          />
        )}
      </main>

      {/* Floating Theme Switcher Widget */}
      <ThemeSwitcher
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
      />

      {/* Price Alert Config Modal */}
      <PriceAlertModal
        game={modalState.game}
        currentAlert={modalState.alert}
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, game: null, alert: null })}
        onSave={handleSaveAlert}
        loading={alertsHook.actionLoading}
      />

      {/* Login & Account Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* Notification Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl bg-slate-900 border border-slate-700 text-white animate-bounce-short">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default App;
