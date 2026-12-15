import { Navigate, useLocation } from "react-router";
import { useAuth } from "~/providers/AuthProvider";
import { useLang } from "~/hooks/useLang";
import styles from "~/components/AuthLayout/AuthLayout.module.scss";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { status, isAuthenticated } = useAuth();
  const { buildHref } = useLang();
  const location = useLocation();

  if (status === "loading") {
    return (
      <main className={styles.page}>
        <div className={styles.loaderWrap} aria-busy="true" aria-live="polite">
          <div className={styles.loader} aria-hidden="true" />
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    const loginHref = buildHref("/login");
    const redirectTo = `${location.pathname}${location.search}${location.hash}`;

    return (
      <Navigate
        to={`${loginHref}${loginHref.includes("?") ? "&" : "?"}redirect=${encodeURIComponent(redirectTo)}`}
        replace
      />
    );
  }

  return <>{children}</>;
}
