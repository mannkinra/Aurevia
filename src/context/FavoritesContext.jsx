import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext(null);

const STORAGE_KEYS = {
  FAVORITES: 'aurevia_bathinda_favorites',
  VISITED: 'aurevia_bathinda_visited',
  SAVED_TRIPS: 'aurevia_bathinda_saved_trips'
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_favorites');
      if (legacy) return JSON.parse(legacy);
      return [];
    } catch (e) {
      return [];
    }
  });

  const [visited, setVisited] = useState(() => {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.VISITED);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_visited');
      if (legacy) return JSON.parse(legacy);
      return [];
    } catch (e) {
      return [];
    }
  });

  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.SAVED_TRIPS);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_saved_trips');
      if (legacy) return JSON.parse(legacy);
      return [];
    } catch (e) {
      return [];
    }
  });

  const [toasts, setToasts] = useState([]);

  // Toast dispatch
  const showToast = (message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    const newToast = { id, message, type };
    setToasts(prev => [...prev, newToast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to sync favorites to localStorage:', e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VISITED, JSON.stringify(visited));
    } catch (e) {
      console.error('Failed to sync visited state to localStorage:', e);
    }
  }, [visited]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_TRIPS, JSON.stringify(savedTrips));
    } catch (e) {
      console.error('Failed to sync trips to localStorage:', e);
    }
  }, [savedTrips]);

  const isFavorite = (id) => favorites.includes(id);

  const toggleFavorite = (id, spotName = 'Spot') => {
    let added = false;
    setFavorites(prev => {
      if (prev.includes(id)) {
        added = false;
        showToast(`${spotName} removed from Bucket List`, 'warning');
        return prev.filter(item => item !== id);
      } else {
        added = true;
        showToast(`${spotName} saved to Bucket List! ❤️`, 'success');
        return [...prev, id];
      }
    });
    return added;
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    showToast('Bucket list cleared', 'info');
  };

  const isVisited = (id) => visited.includes(id);

  const toggleVisited = (id, spotName = 'Spot') => {
    let nowVisited = false;
    setVisited(prev => {
      if (prev.includes(id)) {
        nowVisited = false;
        showToast(`${spotName} marked as not visited yet`, 'info');
        return prev.filter(item => item !== id);
      } else {
        nowVisited = true;
        showToast(`Marked ${spotName} as Visited! 🎉`, 'success');
        return [...prev, id];
      }
    });
    return nowVisited;
  };

  const saveTrip = (trip) => {
    setSavedTrips(prev => [trip, ...prev]);
    showToast('Itinerary saved to My Plans! ✈️', 'success');
  };

  const deleteTrip = (tripId) => {
    setSavedTrips(prev => prev.filter(t => t.id !== tripId));
    showToast('Plan removed', 'warning');
  };

  const value = {
    favorites,
    isFavorite,
    toggleFavorite,
    clearAllFavorites,
    visited,
    isVisited,
    toggleVisited,
    savedTrips,
    saveTrip,
    deleteTrip,
    toasts,
    showToast,
    removeToast
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
