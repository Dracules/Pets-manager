import { useEffect, useRef } from 'react';
import { Navigate } from 'react-router';
import {
  isTokenExpired,
  useAuth,
} from '../../domains/login/context/AuthContext';
import LoadingComponent from '../ui/LoadingComponent';
import styles from './css/ProtectedRoute.module.css';
import { ROUTES } from './constants/routes';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token, refresh, logout, isRefreshing, isLogout } = useAuth();

  const hasNoToken = !token.access_token;
  const isExpired = hasNoToken || isTokenExpired(token.access_token);
  const canRefresh =
    !!token.refresh_token && !isTokenExpired(token.refresh_token);

  const shouldRefresh = isExpired && canRefresh && !isRefreshing;
  const shouldLogout = isExpired && !canRefresh;

  const refreshCalledRef = useRef(false);

  useEffect(() => {
    if (shouldRefresh && !refreshCalledRef.current && !isLogout) {
      refreshCalledRef.current = true;

      refresh()
        .catch(() => {
          logout(true);
        })
        .finally(() => {
          refreshCalledRef.current = false;
        });
    }
  }, [shouldRefresh, refresh, logout]);

  useEffect(() => {
    if (shouldLogout && !isLogout) {
      logout(true);
    }
  }, [shouldLogout, logout]);

  if (shouldRefresh || isRefreshing || shouldLogout) {
    return (
      <div className={styles.overlayWrapper}>
        <div className={styles.screenLoaderOverlay}>
          <LoadingComponent />
        </div>
      </div>
    );
  }

  if (isExpired && !isLogout) {
    return (
      <Navigate to={ROUTES.LOGIN} state={{ isJwtExpired: true }} replace />
    );
  }

  return <>{children}</>;
}
