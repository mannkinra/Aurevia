import React from 'react';
import { useFavorites } from '../context/FavoritesContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useFavorites();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" id="toast-container">
      {toasts.map(toast => {
        let iconClass = 'fas fa-info-circle';
        if (toast.type === 'success') iconClass = 'fas fa-check-circle';
        if (toast.type === 'warning') iconClass = 'fas fa-exclamation-triangle';
        if (toast.type === 'danger') iconClass = 'fas fa-times-circle';

        return (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <i className={iconClass}></i>
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => removeToast(toast.id)}
              aria-label="Close notification"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        );
      })}
    </div>
  );
};
