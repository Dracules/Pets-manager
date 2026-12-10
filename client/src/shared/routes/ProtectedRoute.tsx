import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router';
import {
  isTokenExpired,
  useAuth,
} from '../../domains/login/context/AuthContext';
import LoadingComponent from '../ui/LoadingComponent';
import styles from './css/ProtectedRoute.module.css';
import { ROUTES } from './constants/routes';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token, refresh, logout, isRefreshing, isLogout } = useAuth();
  const location = useLocation();

  const hasNoToken = !token.access_token;
  const isExpired = hasNoToken ? true : isTokenExpired(token.access_token);

  useEffect(() => {
    if (!isLogout && isExpired && !isRefreshing) {
      refresh().catch(() => {
        logout(true);
      });
    }
  }, [location.pathname, isExpired, isRefreshing, refresh, logout]);

  if (!isLogout && hasNoToken && !isRefreshing) {
    return (
      <Navigate to={ROUTES.LOGIN} state={{ isJwtExpired: true }} replace />
    );
  }

  if (isExpired || isRefreshing) {
    return (
      <div className={styles.overlayWrapper}>
        <div className={styles.screenLoaderOverlay}>
          <LoadingComponent />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
